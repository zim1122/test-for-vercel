

const UsersDetailsPage = async ({ params }) => {
    const { userId } = await params;
    console.log("user id", userId);
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

    const user = await res.json();
    console.log(user);
    return (
        <div>
            <h2 className="font-bold">{user.name}</h2>
            <p>{ user.phone}</p>
        </div>
    );
};

export default UsersDetailsPage;