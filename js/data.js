// Seeded from sanitized SQL; admin is a fictional demonstration account.
const seed = {
    "contact": {
        "id": 1,
        "picture": "5f6360ff347c5.webp",
        "title": "Title",
        "subtitle": "Subtitle",
        "description": "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\r\n1. A\r\n2. B\r\n3. C"
    },
    "products": [
        {
            "id": 0,
            "name": "Sample Product",
            "category": "category",
            "price": "123456",
            "description": "FEEL FREE TO DELETE THIS!!!\r\n\r\nLorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            "likes": 0
        }
    ],
    "media": [
        {
            "id": -2,
            "product_id": 0,
            "file_name": "5f636debd28f0.webp",
            "type": "image"
        },
        {
            "id": -1,
            "product_id": 0,
            "file_name": "5f636debd28f01.webp",
            "type": "image"
        },
        {
            "id": 0,
            "product_id": 0,
            "file_name": "5f643a1d52e56.mp4",
            "type": "video"
        }
    ],
    "admins": [
        {
            "id": 1,
            "username": "admin",
            "password": "smile",
            "name": "Demo Admin",
            "picture": "male.webp",
            "description": "Demonstration administrator.",
            "addition": 0,
            "edit": 0,
            "deletion": 0
        }
    ]
};
