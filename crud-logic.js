const storageKey = 'crudItems';

function getItems() {
    const items = localStorage.getItem(storageKey);
    return items ? JSON.parse(items) : [];
}

function saveItems(items) {
    localStorage.setItem(storageKey, JSON.stringify(items));
}

function addItem(itemData) {
    const items = getItems();
    const newItem = {
        id: Date.now().toString(),
        ...itemData
    };
    items.push(newItem);
    saveItems(items);
    return newItem;
}

function getAllItems() {
    return getItems();
}

function getItemById(id) {
    const items = getItems();
    return items.find(item => item.id === id);
}

function updateItem(id, updatedData) {
    const items = getItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
        items[index] = { ...items[index], ...updatedData };
        saveItems(items);
        return items[index];
    }
    return null;
}

function deleteItem(id) {
    const items = getItems();
    const filteredItems = items.filter(item => item.id !== id);
    if (filteredItems.length !== items.length) {
        saveItems(filteredItems);
        return true;
    }
    return false;
}

function clearAllItems() {
    localStorage.removeItem(storageKey);
}