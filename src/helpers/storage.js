export class StorageHelper {
  static setItem(key, data) {
    if (typeof data === "object") {
      localStorage.setItem(key, JSON.stringify(data));
    } else {
      localStorage.setItem(key, data);
    }
  }

  static getItem(key, defaultValue = null) {
    let item = localStorage.getItem(key);
    if (!item) return defaultValue;

    try {
      item = JSON.parse(item);
    } catch {}
    return item;
  }

  static removeItem(key) {
    localStorage.removeItem(key);
  }
}

export const objectToQueryString = (obj) => {
  const keys = Object.keys(obj);
  const keyValuePairs = keys.map((key) => {
    return encodeURIComponent(key) + "=" + encodeURIComponent(obj[key]);
  });
  return keyValuePairs.join("&");
};
