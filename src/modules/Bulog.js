class Bulog{
    Kabarin(message, meta ){
        this.writeLog("Info", message, meta);
    }
    Awas(message, meta ){
        this.writeLog("Warning", message, meta);
    }
    Kacau(message, meta ){
        this.writeLog("Error", message, meta);
    }
    writeLog(level, message, meta = {}) {
    const logEntry = {
        level,
        message,
        ...meta,        
        timestamp: new Date().toISOString(),
    };

    const jsonLog = JSON.stringify(logEntry);
    console.log(jsonLog);
}
}

// Export fungsi log
module.exports = new Bulog();
