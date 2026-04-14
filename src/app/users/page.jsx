import Link from "next/link";


export const  metadata = {
  title: 'All Users',
  description: 'All the users info is here...',
}

const UsersPage = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
const users= await res.json()

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-3 container mx-auto gap-3 bg-white p-4">
                {
                    users.map(user =>  
         <div key={user.id} className="card card-border bg-base-100 w-96">
  <div className="card-body">
                                <h2 className="card-title">{user.name}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                                <div className="card-actions justify-end">
                            <Link href={`/users/${user.id}`}>     
                                        <button className="btn btn-primary">Show Details</button>
                                        </Link>   
    </div>
  </div>
</div>
                    )
                }

            </div>
        </div>
    );
};

export default UsersPage;