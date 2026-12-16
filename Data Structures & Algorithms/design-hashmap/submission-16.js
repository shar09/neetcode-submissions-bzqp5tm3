class MyHashMap {
    constructor() {
        this.map = Array(2).fill(null);
        this.size = 2;
        this.count = 0;
        this.deletedCount = 0;
        this.deleted = Symbol("DELETED");
    }

    hash(key) {
        return key % this.size;
    }

    find(key) {
        let index = this.hash(key);
        const map = this.map;
        const size = this.size;

        for (let step = 0; step < size; step++) {
            const slot = map[index];

            if (slot === null) return -1;
            
            if (slot === this.deleted) {
                index = (index + 1) % size;
                continue;
            }

            const k = slot[0];
 
            if (k === key) return index;

            index = (index + 1) % size;
        }

        return -1;
    }

    insert(key, value) {
        let index = this.hash(key);

        const map = this.map;
        const size = this.size;

        let firstDeletedIndex = -1;

        for (let step = 0; step < size; step++) {
            const slot = map[index];
            
            if (slot === this.deleted) {
                if (firstDeletedIndex === -1) firstDeletedIndex = index;
            } else if (slot === null) {
                if (firstDeletedIndex === -1) {
                    map[index] = [key, value];
                } else {
                    map[firstDeletedIndex] = [key, value];
                    this.deletedCount -= 1;
                }
                this.count += 1;
                return;
            } else {
                const k = slot[0];

                if (k === key) {
                    map[index] = [key, value];
                    return;
                }
            }
            
            index = (index + 1) % size;
        }
    }

    rehash() {
        const oldMap = this.map;

        this.size = Math.max(this.count * 2, 4);
        this.map = Array(this.size).fill(null);
        this.count = 0;
        this.deletedCount = 0;

        for (const entry of oldMap) {
            if (entry === this.deleted || entry === null) continue;

            this.insert(entry[0], entry[1]);
        }
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if (this.count + this.deletedCount >= this.size) this.rehash();

        this.insert(key, value);
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        const index = this.find(key);

        return index === -1 ? -1 : this.map[index][1];
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key) {
        const index = this.find(key);

        if (index >= 0) {
            this.map[index] = this.deleted;
            this.count -= 1;
            this.deletedCount += 1;
        }
    }
}

/**
 * Your MyHashMap object will be instantiated and called as such:
 * var obj = new MyHashMap()
 * obj.put(key,value)
 * var param_2 = obj.get(key)
 * obj.remove(key)
 */

// use a array to create map

// state:
    // array
    // size
    // count
    // deletedCount
    // deleted symbol

// hash: key % size

// since we are using open addressing, once a pair is removed mark that slot as deleted.
// reason is if the slot is marked as null, the search for a key might end early without finding the actual key. if slots are marked as deleted, the search keeps continuing until a null index is found. 

// helper functions:
    // find: returns the index. can be used for get and remove
    // insert: uses open addressing. used in rehash and put
    // rehash: count + deletedCount >= size
