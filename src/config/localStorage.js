const  persistStorage = {};

 persistStorage.setToken = (token) => sessionStorage.setItem("AUTH_TOKEN",token);
 persistStorage.getToken = () => sessionStorage.getItem("AUTH_TOKEN");

 export {persistStorage};