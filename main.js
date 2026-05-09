const getUsers = async () => {

    try{

         const response = await axios.get(`http://ums12.runasp.net/api/users?limit=1000`);

  return response.data;
    
    }catch(error){
        
        document.querySelector(".users_data").innerHTML=`<div class="text-red-500">error</div>`;
    
        return null
    }finally{
          document.querySelector(".loader-container").classList.add('hidden')
    }
 
};

const displayUsers = async () => {
    try{
  const data = await getUsers();

  const result = data.users
    .map((user) => {
      return `
      <tr class="hover:bg-gray-50 transition">
        <td class="px-3 py-3 text-gray-400">${user.id}</td>
        <td class="px-3 py-3 font-medium">${user.name}</td>
      

        <td class="px-3 py-3 text-gray-400">
          <img src="${user.imageUrl}" class="w-[150px]" />
        </td>

        <td class="px-3 py-3">
          <div class="flex gap-1.5">
            <a href='./user-details.html?userId=${user.id}' target="_blank" class="px-2 py-1 text-xs border border-gray-200 rounded-md">
              View
            </a>

            <button class="px-2 py-1 text-xs border border-gray-200 rounded-md">
              Edit
            </button>

            <button class="px-2 py-1 text-xs border border-red-100 rounded-md text-red-500"onclick=deleteUser(${user.id})>
              Delete
            </button>
          </div>
        </td>
      </tr>
      `;
    })
    .join("");

  console.log(data.users);

  document.querySelector(".usersCount").textContent =
    `${data.totalCount} users`;

  document.querySelector(".users_data").innerHTML = result;
  document.querySelector(".loader-container").classList.add('hidden')
}catch(error){

}
};

displayUsers();


const deleteUser=async(id)=>{
    try{
    const response=await axios.delete(`http://ums12.runasp.net/api/users/${id}`)
console.log(response);
if(response.status==200){
    location.href='./users.html'
}
    }catch(error){
        alert("error")
    }


}


const addUserForm=document.forms['addUserForm']


addUserForm.onsubmit=async(e)=>{
    e.preventDefault();

    const formData=new FormData(addUserForm);

    const response=await axios.post(`http://ums12.runasp.net/api/users`,formData)
  
    if(response.status==200){
        location.href='./users.html'
    }
}