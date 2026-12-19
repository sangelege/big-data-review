(()=>{function route(){
 const key=location.hash.slice(1).split('/')[0];
 if(key&&!['top','chapters','extras','priorities',''].includes(key)&&!key.startsWith(':~:text'))location.replace('classic.html'+location.search+location.hash)
}
route();addEventListener('hashchange',route)})();
