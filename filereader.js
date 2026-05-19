class PromiseFileReader {
    static #read(method, blob) {
        return new Promise((resolve, reject) => {
            let reader = new FileReader();
            reader.onload = (event) => resolve(event.target.result);
            reader.onerror = reject;
            reader[method](blob);
        });
    }
    static text(blob) {
        return this.#read('readAsText', blob);
    }
    static arrayBuffer(blob) {
        return this.#read('readAsArrayBuffer', blob);
    }
    static binaryString(blob) {
        return this.#read('readAsBinaryString', blob);
    }
    static dataURL(blob) {
        return this.#read('readAsDataURL', blob);
    }
    static async json(blob) {
        const text = await this.text(blob);
        return JSON.parse(text);
    }
    static async base64(blob) {
        const dataURL = await this.dataURL(blob);
        return dataURL.slice(dataURL.indexOf(',') + 1);
    }
}
