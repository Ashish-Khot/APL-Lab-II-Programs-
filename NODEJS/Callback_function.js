


function Hello (name, fun2){
    console.log("Hello ",name);
    fun2();
}

function fun2(){
    console.log("This is a callback function ");  
}


const Para =(name)=>{
    Hello(name,fun2);
}

Para("Ashish");

// By using the arrow function

const addition = (a,b)=>{
    return a+b
}

const result = ((callback)=>{

    let sum = callback(5,8);

    console.log("Sum = ",sum);

});

result(addition);


