import Link from "next/link";

async function getUsers() {
  const res = await fetch("http://localhost:3000/api/users", {
    cache: "no-store",
  });
  return res.json();
}

export default async function Page() {
  const users = await getUsers();

  return (
    <div>
      <h1>User List</h1>

      {users.map((item:{id: number, name: string}) => (
        <div key={item.id}>
          <Link href={`/users/${item.id}`}>
            {item.name}
          </Link>
          <span style={{ marginLeft: "10px" }}>
            <Link href={`/users/${item.id}/update`}>
              Edit
            </Link>
            <Link href={`/users/${item.id}/delete`} style={{ marginLeft: "10px" }}>
              Delete
            </Link>
          </span>
        </div>
      ))}
    </div>
  );
}
