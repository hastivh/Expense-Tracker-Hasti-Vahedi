export const addTransactionAction = (transaction) => {
    return { type: 'ADD_TRANSACTION', payload: transaction };
};

export const deleteTransactionAction = (id) => {
    return { type: 'DELETE_TRANSACTION', payload: id };
};

export const addCategoryAction = (category) => {
    return { type: 'ADD_CATEGORY', payload: category };
};