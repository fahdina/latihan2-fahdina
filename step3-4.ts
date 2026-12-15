/*step 3*/
type User = {
    id: number;
    name: string;
    age: number;
};

type GroupedUsers = {
    adult: User[];
    minor: User[];
};

function groupByAge(users: User[]): GroupedUsers {
    return users.reduce<GroupedUsers>(
        (hasil, user) => {
            if (user.age >= 18) {
                hasil.adult.push(user);
                } else {
                    hasil.minor.push(user);
                }
                return hasil;
            },
            {adult: [], minor: [] }
                );
            }
            const sampleUsers: User [] = [
    {id: 1, name: "Martin", age: 18},
    {id: 2, name: "James", age: 21},
    {id: 3, name: "Juhoon", age: 18},
    {id: 4, name: "Seonghyeon", age: 17},
    {id: 5, name: "Keonho", age: 17},
            ];
            
            console.log("Hasil Latihan 3:", groupByAge(sampleUsers));
    /*step 4*/
    type ApiUser = {
        id: number;
        name: string;
        email:string;
    };

    async function getApiUsers(): Promise<ApiUser[]> {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }
        const data: ApiUser[] = await res.json();
        return data;
    }

    getApiUsers()
    .then((users) => {
        console.log("Hasil latihan 4 (jumlah user):", users.length);
        console.log("User pertama dari API:", users[0]);
    })
    .catch((err) => console.error("Gagal mengambil data:", err));