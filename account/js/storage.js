/* localStorage helpers with safe parsing */
(function(){
  const store = {
    getString(key, fallback=""){
      try{
        const v = localStorage.getItem(key);
        return v === null ? fallback : String(v);
      }catch(e){ return fallback; }
    },
    setString(key, value){
      try{ localStorage.setItem(key, String(value)); }catch(e){}
    },
    getNumber(key, fallback=0){
      const s = this.getString(key, null);
      if (s === null) return fallback;
      const n = Number(s);
      return Number.isFinite(n) ? n : fallback;
    },
    setNumber(key, value){
      this.setString(key, String(value));
    },
    getArray(key, fallback=[]){
      try{
        const s = localStorage.getItem(key);
        if (!s) return Array.isArray(fallback) ? fallback : [];
        const v = JSON.parse(s);
        return Array.isArray(v) ? v : (Array.isArray(fallback) ? fallback : []);
      }catch(e){ return Array.isArray(fallback) ? fallback : []; }
    },
    setArray(key, arr){
      try{ localStorage.setItem(key, JSON.stringify(arr)); }catch(e){}
    },
    getObject(key, fallback=null){
      try{
        const s = localStorage.getItem(key);
        if (!s) return fallback;
        const v = JSON.parse(s);
        return v && typeof v === 'object' ? v : fallback;
      }catch(e){ return fallback; }
    },
    setObject(key, obj){
      try{ localStorage.setItem(key, JSON.stringify(obj)); }catch(e){}
    }
  };
  window.ACM_STORE = store;
})();