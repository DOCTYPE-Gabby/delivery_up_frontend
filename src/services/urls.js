export const user_URLS = {
    home: 'https://delivery-up-backend.onrender.com/api/home',
    register_URL: 'https://delivery-up-backend.onrender.com/api/register',
    user_addresses_URL_POST: 'https://delivery-up-backend.onrender.com/api/users/register-address',
    login: 'https://delivery-up-backend.onrender.com/api/users/login',
    user_addresses_get: 'https://delivery-up-backend.onrender.com/api/users/my-addresses',
    user: 'https://delivery-up-backend.onrender.com/api/users/user',
    update: 'https://delivery-up-backend.onrender.com/api/users/update'
}

export const store_URLS = {
    create_store: 'https://delivery-up-backend.onrender.com/api/create-store',
    get_store: 'https://delivery-up-backend.onrender.com/api/store',
    home_store_menu: (store_id) => `https://delivery-up-backend.onrender.com/api/home/${store_id}/menu`,
   
    store_profile_patch: 'https://delivery-up-backend.onrender.com/api/store/profile',
    my_store_menu: 'https://delivery-up-backend.onrender.com/api/my-store/menu',
    new_item:'https://delivery-up-backend.onrender.com/api/my-store/new-item'

}

export const orders_URLS = {
    user_get_orders: 'https://delivery-up-backend.onrender.com/api/users/orders',
    order: 'https://delivery-up-backend.onrender.com/api/order'

}

export const carts_URL = {
     cart_get: 'https://delivery-up-backend.onrender.com/api/cart',
    cart_post: 'https://delivery-up-backend.onrender.com/api/cart',
    cart_patch: 'https://delivery-up-backend.onrender.com/api/cart',
    cart_delete: 'https://delivery-up-backend.onrender.com/api/cart/delete',
}

export const wallet_URLS = {
    wal_post: 'https://delivery-up-backend.onrender.com/api/wallet',

}