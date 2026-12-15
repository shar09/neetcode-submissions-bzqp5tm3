class MyHashSet {
    constructor() {
        this.set = Array(2).fill(null);
        this.size = 2;
        this.count = 0;
        this.deletedCount = 0;
        this.deleted = Symbol("DELETED");
    }

    hash(key) {
        return key % this.size;
    }

    find (key) {
        let index = this.hash(key);
        const set = this.set;
        const size = this.size;

        // possible values: key, not key, null, deleted
        for (let step = 0; step < size; step++) {
            if (set[index] === key) return index;

            if (set[index] === null) return -1;

            index = (index + 1) % size;
        }

        return -1;
    }

    insert(key) {
        let index = this.hash(key);
        const set = this.set;
        const size = this.size;
        let deletedIndex = -1;

        for (let step = 0; step < size; step++) {
            const value = set[index];

            if (value === key) return;

            if (value === this.deleted) {
                if (deletedIndex === -1) deletedIndex = index;
            } else if (value === null) { // insert
                if (deletedIndex === -1) {
                    set[index] = key;
                } else {
                    set[deletedIndex] = key;
                }
                this.count += 1;
                return;
            }

            index = (index + 1) % this.size;
        }
    }

    rehash() {
        this.size = Math.max(this.count * 2, 4);
        this.count = 0;
        this.deletedCount = 0;
        
        const oldSet = this.set;
        this.set = Array(this.size).fill(null);

        for (const key of oldSet) {
            if (key === null || key === this.deleted) continue;

            this.insert(key);
        }
    }

    /**
     * @param {number} key
     * @return {void}
     */
    add(key) {
        if (this.count + this.deletedCount >= this.size) this.rehash();

        this.insert(key);
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key) {
        const index = this.find(key);

        if (index >= 0) {
            this.set[index] = this.deleted;
            this.deletedCount += 1;
            this.count -= 1;
        }
    }

    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key) {
        const index = this.find(key);

        return index === -1 ? false : true;
    }
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * var obj = new MyHashSet()
 * obj.add(key)
 * obj.remove(key)
 * var param_3 = obj.contains(key)
 */

// use an array to build the hashset

// hash function:
    // size of the array % key = index position of the key
    // by mod we can ensure the key is placed within the array indexes available

// add:
    // in case of hash collision we will use linear probing

// remove:
    // for remove we need to use "delete" instead of putting null because we are using open addressing, putting a null value could cause open addressing search to end abruptly

// rehash function:
    // if count + deletedCount >= floor (size / 2)
    // create new set using count * 2 size

// constructor state:
    // array, size, count, deletedCount, symbol ("deleted")

// helper functions:
    // hash
    // insert: used in add and rehash
    // rehash: used in add
    // find: returns the index if key exists else returns -1

// insert:
    // same as key
        // return

    // deleted
        // set deleted index
    
    // null && found deleted slot
        // insert in deleted slot
    
    // only null and no deleted slot
        // insert in null slot

    // already filled with different value
        // keep looking
    
    // 9
    // deleted
    // null
