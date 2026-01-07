import { create } from 'zustand';
import { db } from '../config/firebase';
import { collection, doc, getDocs, addDoc, updateDoc, deleteDoc, query, where, serverTimestamp } from 'firebase/firestore';

export const useAddressStore = create((set, get) => ({
    addresses: [],
    selectedAddress: null,
    loading: false,
    error: null,

    // Fetch all addresses for a user
    fetchAddresses: async (userId) => {
        if (!userId) {
            set({ loading: false, addresses: [] });
            return [];
        }

        set({ loading: true, error: null });
        try {
            const addressesRef = collection(db, 'users', userId, 'addresses');
            const snapshot = await getDocs(addressesRef);

            const addresses = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
            }));

            // Sort by default first, then by createdAt
            addresses.sort((a, b) => {
                if (a.isDefault) return -1;
                if (b.isDefault) return 1;
                return new Date(b.createdAt) - new Date(a.createdAt);
            });

            set({ addresses, loading: false });

            // Auto-select default address if none selected
            const defaultAddress = addresses.find(addr => addr.isDefault);
            if (defaultAddress && !get().selectedAddress) {
                set({ selectedAddress: defaultAddress });
            }

            return addresses;
            return addresses;
        } catch (error) {
            console.error('Fetch addresses error:', error);
            // If permission denied, likely guest or rules issue - don't show error UI
            if (error.code === 'permission-denied' || error.message.includes('permission')) {
                set({ addresses: [], loading: false });
                return [];
            }
            set({ error: error.message, loading: false });
            return [];
        }
    },

    // Add new address
    addAddress: async (userId, addressData) => {
        set({ loading: true, error: null });
        try {
            // Guest mode (Local only)
            if (!userId) {
                // If marks as default, unset others locally
                if (addressData.isDefault || get().addresses.length === 0) {
                    const updatedAddresses = get().addresses.map(a => ({ ...a, isDefault: false }));
                    set({ addresses: updatedAddresses });
                }

                const newAddress = {
                    id: 'guest_addr_' + Date.now(),
                    ...addressData,
                    isDefault: addressData.isDefault || get().addresses.length === 0,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                };

                set(state => ({
                    addresses: [newAddress, ...state.addresses],
                    loading: false,
                    selectedAddress: newAddress.isDefault ? newAddress : state.selectedAddress || newAddress
                }));
                return newAddress;
            }

            // Authenticated User (Firestore)
            const addressesRef = collection(db, 'users', userId, 'addresses');

            // If this is the first address or marked as default, unset other defaults
            if (addressData.isDefault || get().addresses.length === 0) {
                await get().unsetAllDefaults(userId);
            }

            const newAddress = {
                ...addressData,
                isDefault: addressData.isDefault || get().addresses.length === 0,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            };

            const docRef = await addDoc(addressesRef, newAddress);

            const address = {
                id: docRef.id,
                ...newAddress,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            set(state => ({
                addresses: [address, ...state.addresses],
                loading: false,
            }));

            // Auto-select if it's the default
            if (address.isDefault) {
                set({ selectedAddress: address });
            }

            return address;
        } catch (error) {
            console.error('Add address error:', error);
            set({ error: error.message, loading: false });
            return null;
        }
    },

    // Update existing address
    updateAddress: async (userId, addressId, updates) => {
        if (!addressId) return false;

        set({ loading: true, error: null });
        try {
            // Guest Mode
            if (!userId) {
                if (updates.isDefault) {
                    const updatedAddresses = get().addresses.map(a => ({ ...a, isDefault: false }));
                    set({ addresses: updatedAddresses });
                }

                set(state => ({
                    addresses: state.addresses.map(addr =>
                        addr.id === addressId
                            ? { ...addr, ...updates, updatedAt: new Date().toISOString() }
                            : addr
                    ),
                    loading: false
                }));

                const updatedAddress = get().addresses.find(a => a.id === addressId);
                if (get().selectedAddress?.id === addressId) {
                    set({ selectedAddress: updatedAddress });
                }
                return true;
            }

            // Auth Mode
            const addressRef = doc(db, 'users', userId, 'addresses', addressId);

            // If setting as default, unset others
            if (updates.isDefault) {
                await get().unsetAllDefaults(userId);
            }

            await updateDoc(addressRef, {
                ...updates,
                updatedAt: serverTimestamp(),
            });

            set(state => ({
                addresses: state.addresses.map(addr =>
                    addr.id === addressId
                        ? { ...addr, ...updates, updatedAt: new Date().toISOString() }
                        : addr
                ),
                loading: false,
            }));

            // Update selected address if it's the one being updated
            const updatedAddress = get().addresses.find(a => a.id === addressId);
            if (get().selectedAddress?.id === addressId) {
                set({ selectedAddress: updatedAddress });
            }

            return true;
        } catch (error) {
            console.error('Update address error:', error);
            set({ error: error.message, loading: false });
            return false;
        }
    },

    // Delete address
    deleteAddress: async (userId, addressId) => {
        if (!addressId) return false;

        set({ loading: true, error: null });
        try {
            // Guest Mode
            if (!userId) {
                const wasDefault = get().addresses.find(a => a.id === addressId)?.isDefault;

                set(state => ({
                    addresses: state.addresses.filter(addr => addr.id !== addressId),
                    loading: false
                }));

                if (get().selectedAddress?.id === addressId) {
                    set({ selectedAddress: null });
                }

                // If detected/guest was default and deleted, try to select another?
                // Guest usually only has one? 
                return true;
            }

            // Auth Mode
            const addressRef = doc(db, 'users', userId, 'addresses', addressId);
            await deleteDoc(addressRef);

            const wasDefault = get().addresses.find(a => a.id === addressId)?.isDefault;

            set(state => ({
                addresses: state.addresses.filter(addr => addr.id !== addressId),
                loading: false,
            }));

            // If deleted address was selected, clear selection
            if (get().selectedAddress?.id === addressId) {
                set({ selectedAddress: null });
            }

            // If deleted address was default, set first address as default
            if (wasDefault && get().addresses.length > 0) {
                const firstAddress = get().addresses[0];
                await get().setDefaultAddress(userId, firstAddress.id);
            }

            return true;
        } catch (error) {
            console.error('Delete address error:', error);
            set({ error: error.message, loading: false });
            return false;
        }
    },

    // Set address as default
    setDefaultAddress: async (userId, addressId) => {
        if (!userId || !addressId) return false;

        try {
            // Unset all defaults first
            await get().unsetAllDefaults(userId);

            // Set new default
            const addressRef = doc(db, 'users', userId, 'addresses', addressId);
            await updateDoc(addressRef, {
                isDefault: true,
                updatedAt: serverTimestamp(),
            });

            set(state => ({
                addresses: state.addresses.map(addr => ({
                    ...addr,
                    isDefault: addr.id === addressId,
                })),
            }));

            // Update selected address
            const defaultAddress = get().addresses.find(a => a.id === addressId);
            set({ selectedAddress: defaultAddress });

            return true;
        } catch (error) {
            console.error('Set default address error:', error);
            return false;
        }
    },

    // Helper: Unset all default addresses
    unsetAllDefaults: async (userId) => {
        const addresses = get().addresses.filter(a => a.isDefault);

        for (const address of addresses) {
            const addressRef = doc(db, 'users', userId, 'addresses', address.id);
            await updateDoc(addressRef, { isDefault: false });
        }
    },

    // Select address (for checkout, etc.)
    selectAddress: (address) => {
        set({ selectedAddress: address });
    },

    // Set guest address (local only)
    setGuestAddress: (addressData) => {
        const guestAddress = {
            id: 'guest_loc_' + Date.now(),
            type: 'Location',
            name: 'Guest',
            isDefault: true,
            ...addressData,
        };
        set({ selectedAddress: guestAddress });
        return guestAddress;
    },

    // Clear error
    clearError: () => set({ error: null }),
}));
