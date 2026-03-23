    const submit = document.querySelector("#add");

    const edit = document.querySelector("#update");



    //POST

    submit.addEventListener('click', ()=>{

        let fname=document.querySelector("#fname").value;

        let lname=document.querySelector("#lname").value;

        let username=document.querySelector("#username").value;

        let password=document.querySelector("#password").value;

        let email=document.querySelector("#email").value;

        let role=document.querySelector("#role").value;

        let idnumber=document.querySelector("#idnumber").value;

        let formData={fname,lname,username,password,email,role,idnumber};



        fetch("http://localhost:9000/api/ipwd",{

            method: 'POST',

            body: JSON.stringify(formData),

            headers:{

                "Content-Type":"application/json"

            }

        }).catch((error)=>{

            console.log(error);

        })

        alert("User Added Successfully");

        location.reload();

    })



        




    window.addEventListener('load', ()=>{

        getUsers();

    })



    function getUsers(){

        let table="";

        //fetch                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               "

        fetch('http://localhost:9000/api/ipwd', {mode:'cors'})

        .then(response=>{

            console.log(response);

            return response.json();

        })

        .then(data=>{

            console.log(data);

            data.forEach(element=>{

                // html+= `<li>${element.first_name} ${element.last_name} <a href="javascript:void(0)">
                // <a href="javascript:void(0)">
                table+= `<tr>

                <td>${element.id}</td>
                
                <td>${element.first_name}, ${element.last_name}</td>
                
                <td>${element.username}</td>

                <td>${element.password}</td>

                <td>${element.email}</td>

                <td>${element.role}</td>

                <td>${element.idnumber}</td>

            

                <td><a href="javascript:void(0)" onclick="updateMember(${element.id})">Edit</a></td>



                <td><a href="javascript:void(0)" onclick="deleteMember(${element.id})">Burahin</a></td>

                </tr>`;

                

            })



        document.querySelector("#content").innerHTML=table

        })

        .catch(error=>{

            console.log(error);

        })



    }

    //delete

    function deleteMember(id){



        if(!confirm("Are you sure you want to delete this user?")){

            return;



        }

        location.reload();

        fetch('http://localhost:9000/api/ipwd',{

            method:"DELETE",

            body: JSON.stringify({id}),

            headers:{

            "Content-Type":"application/json"

            },

        }).then(response=> response.text())

        .then(response=> console.log(response))

        .catch(error=>{

            console.log(error);

        })

    }



    //search

    function updateMember(id){

        fetch(`http://localhost:9000/api/ipwd`)

        .then(response => response.json())

        .then(data=>{

            document.querySelector("#fname").value=data[0].first_name;

            document.querySelector("#lname").value=data[0].last_name;

            document.querySelector("#username").value=data[0].username;

            document.querySelector("#password").value=data[0].password;

            document.querySelector("#email").value=data[0].email;

            document.querySelector("#role").value=data[0].role;

            document.querySelector("#idnumber").value=data[0].idnumber;

            document.querySelector("#id").value=data[0].id;

        }).catch(error=>{

            
        })

    }



    edit.addEventListener('click',()=>{

        let fname=document.querySelector("#fname").value;

        let lname=document.querySelector("#lname").value;

        let username=document.querySelector("#username").value;

        let password=document.querySelector("#password").value;

        let email=document.querySelector("#email").value;

        let role=document.querySelector("#role").value;

        let idnumber=document.querySelector("#idnumber").value;



        let id=document.querySelector("#id").value;

        

        let formData={fname,lname,email,username,password,email,role, idnumber, id};

        fetch('http://localhost:9000/api/ipwd',{

            method: 'PUT',

            body: JSON.stringify(formData),

            headers:{

                "Content-Type":"application/json"



                },

            }).catch((error)=>{

                console.log(error);

            })

            alert("User Updated Succesafully");

            location.reload();



    })