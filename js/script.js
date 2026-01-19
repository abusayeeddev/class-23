// Namta Number part start 
{
    
    let namta6 = 6
    let namta7 =7
    let namtanumber7 ="7 Namta Number"

    console.log(`Namta Number ${namta6}`);
    
    for(let i =1 ; i < 11 ;i++){
        console.log(namta6+" "+"x"+" "+1+" "+" "+"="+" "+namta6*i);
          
    }

    console.log(namtanumber7);
    console.log(namta7+" "+"x"+" "+1+" "+" "+"="+" "+namta7*1);
    console.log(namta7+" "+"x"+" "+2+" "+" "+"="+" "+namta7*2);
    console.log(namta7+" "+"x"+" "+3+" "+" "+"="+" "+namta7*3);
    console.log(namta7+" "+"x"+" "+4+" "+" "+"="+" "+namta7*4);
    console.log(namta7+" "+"x"+" "+5+" "+" "+"="+" "+namta7*5);
    console.log(namta7+" "+"x"+" "+6+" "+" "+"="+" "+namta7*6);
    console.log(namta7+" "+"x"+" "+7+" "+" "+"="+" "+namta7*7);
    console.log(namta7+" "+"x"+" "+8+" "+" "+"="+" "+namta7*8);
    console.log(namta7+" "+"x"+" "+9+" "+" "+"="+" "+namta7*9);
    console.log(namta7+" "+"x"+" "+10+" "+" "+"="+" "+namta7*10);
}
// Namta Number part end

// Object part start 

{
    let aboutMe = {
    name: "Abu Sayeed",
    age :22,
    city:"Feni",
    sscBatch:2019,
    };
    console.log(`My name is ${aboutMe.name} ,My age ${aboutMe.age} ,My city ${aboutMe.city},My SSC Batch ${aboutMe.sscBatch}`);
   
}

{
    let {name,age,city} = {
        name:"Sayeed",
        city:"dhaka",
        age:22,
    }
    console.log(`My name is ${name} My city ${city}`);
    
}

{
    let teamsetup ={
        teamsOne:{
            name:"sumi das",
            age:23,
            salary:200000,
        },
        teamsTwo:{
            name:"Abu Sayeed",
            age:22,
            salary: "job nai tai ami pokir"
        }
    }
    console.log(teamsetup.teamsTwo.salary);
    
    
    
}

// Object part end


// Array part start 

{
    let teamMember =["A","B","D","E","S","U","Y"];
    console.log(teamMember[0]);
    
}

{
    let teams = [
        {name : "al amin sir" ,salary:500000, city:"Dhaka"},  
        {name : "Abu Sayeed" , age:22, city:"Feni"},
        {name : "sayem Sarker", age: 23, city:"mymensingh"},
    ]

    console.log(teams[0]);
    
}
// Array part end

// object & array part start
{
    let teamup = {
        teamupOne:[{
            name:"Sayeed",
            salary: "Ami ekhn pokir",
            city:"dhaka"
        }],
        teamupTwo:[{
            name:"sayem sarker",
            salary:100000,
            city:"mymensingh"
        }]
    }
    console.log(teamup.teamupTwo);
    console.log(teamup.teamupOne);
    
    
    
} 
// object & array part end
