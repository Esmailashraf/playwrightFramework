export const getUsers = async (request) => {
    const response = await request.get(
        'https://dummyjson.com/users'
    );

    return response;
};