const TOKEN_KEY='jwt';

export function getToken():string | null{
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token:string):void{
    return localStorage.setItem(TOKEN_KEY,token);
}

export function clearToken():void{
    localStorage.removeItem(TOKEN_KEY);
}

export function isTokenExpired(token:string):boolean{
    try {
        const payload = token.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");
        const {exp} = JSON.parse(atob(payload));
        return typeof exp !== "number" || exp * 1000<=Date.now();
    } catch (error) {
        return true;
    }
}

export function forceSignout():void{
    clearToken();
    window.location.assign("/sign-in");
}