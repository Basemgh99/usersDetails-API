



const params=new URLSearchParams(location.search);
const userId=params.get("userId");


const getUser=async()=>{
    const response=await axios.get(`http://ums12.runasp.net/api/users/${userId}`)
    return response.data
    
}

const displayUsers=async()=>{
    const data=await getUser();
    const user=data.data

    document.querySelector(".userName").textContent=user.name
    
}


displayUsers()
