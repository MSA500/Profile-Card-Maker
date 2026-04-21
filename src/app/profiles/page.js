import ProfileCard from "../_components/profilecard"

async function getUsers() {
    let data = await fetch("http://localhost:3000/api/user");
    data = await data.json();
    return data.result;
}

export default async function ProfilePage() {
    
    const users = await getUsers();

    return (
        <>
        <div className="pt-30 w-full flex justify-center items-center">
        <div className="flex flex-wrap
        justify-center items-center gap-6 ">
            {/* <ProfileCard image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAZrmVOnVkmMXbxKsdup62kGGvEnXrIcI8HdZlpBIp7u2XCAW4zSpC4VBJtpRdQHAhD7I&usqp=CAU"} name={"Tom"} friends={"23.3 K"} saves={"1.1 K"} likes={"2.5 M"}  />
            <ProfileCard image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUqPr2U6tlu4w4KjKLOaEug-dAt5Sq38W7nA&s"} name={"Memer"} friends={"2 M"} saves={"23.1 K"} likes={"55.6 M"}  />
            <ProfileCard image={"https://i.pinimg.com/236x/29/c1/37/29c1370e77372a49bfe5278990ce2829.jpg"} name={"Walay Loog"} friends={"8.3 M"} saves={"66.3 K"} likes={"1.3 B"}  />
            <ProfileCard image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEfHPgHXQxpL9cctVH2Keurev9Z3LL4Dvs4A&s"} name={"Funny Things"} friends={"89.3 K"} saves={"14.1 K"} likes={"13 M"}  />
            <ProfileCard image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6kVDZCKDRy_KpLH_YCVHaISvB7VcMVA7WuQ&s"} name={"Tip Top"} friends={"1.3 K"} saves={"5"} likes={"2 K"}  />
            <ProfileCard image={"https://upload.wikimedia.org/wikipedia/commons/b/be/Cristiano_Ronaldo%2C_2023.jpg"} name={"Ronaldo"} friends={"678.3 M"} saves={"55 M"} likes={"22 B"}  />
             */}
            
            {
                !(users[0])? <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">No user Available</h1>:
                users.map((item)=>
                    (<ProfileCard key={item._id} image={item.imageURL} name={item.name} friends={item.friends} saves={item.saves} likes={item.likes} username={item.username} />)
                )
            }

        </div>
        </div>
        </>
    )
}