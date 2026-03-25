export function masodfoku(a,b,c){
    let D = b * b -4 * a *c

    if (D<0){
        const x1=(-b + Math.sqrt(D))/ (2*a)
        const x2=(-b - Math.sqrt(D))/ (2*a)
        return {x1 : x1, x2 : x2}
    }
    else if (D===0){
        const x = -b / (2*a);


        return{x1:x, x2:x};
    }else{
    return {x1: "Nincs valós válasz"
           ,x2: "Nincs valós válasz"}
    }

    
}
