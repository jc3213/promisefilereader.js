const PromiseFileReader = (() => {
    function reader(method, blob) {
        return new Promise((resolve, reject) => {
            let reader = new FileReader();
            reader.onload = (event) => resolve(event.target.result);
            reader.onerror = reject;
            reader[method](blob);
        });
    }

    return {
        text(blob) {
            return reader('readAsText', blob);
        },

        arrayBuffer(blob) {
            return reader('readAsArrayBuffer', blob);
        },

        binaryString(blob) {
            return reader('readAsBinaryString', blob);
        },

        dataURL(blob) {
            return reader('readAsDataURL', blob);
        },

        async json(blob) {
            const text = await reader('readAsText', blob);
            return JSON.parse(text);
        },

        async base64(blob) {
            const dataURL = await reader('readAsDataURL', blob);
            return dataURL.slice(dataURL.indexOf(',') + 1);
        }
    };
})();
