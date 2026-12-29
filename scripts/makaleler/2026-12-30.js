// Yayın sırası: son eklenen blog sayfasında en üstte görünür.
module.exports = ["geo", "chatgpt-reklam", "claude", "gemini", "chatgpt", "karsilastirma"].map((f) => require("./" + f + ".js"));
