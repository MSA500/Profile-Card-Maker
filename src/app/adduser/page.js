import { UiPage } from "../_components/inputfield";

async function getUsers() {
    let data = await fetch("http://localhost:3000/api/user");
    data = await data.json();
    return data.result;
}

export default async function AddUserPage(){
    const users = await getUsers()
   

    return(<>
        <UiPage data={users}/>
    </>)
}

