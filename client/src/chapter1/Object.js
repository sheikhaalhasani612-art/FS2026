function Object()
{

const student={
    id: 102,
    name: 
    {
        first:"sheikha",
        last: "Alhasani",
    },
    mark:89,
};

const student1={
    id: [1,2,3],
    name: ["sheikha", "Noor","Hoor"],
    mark:89,
};

const list=[
    {
        id:1,
        name: "sheikha"
    },
    {
        id:2,
        name: "fatima"
    },
    {
        id:3,
        name: "Aisha"
    },
]



console.log(student);
console.log(student1);
console.log(list);
return(
    <div>
        <h1>Object</h1>
        {student.name.last}
        <br></br>
        {student1.name[1]}
        <br></br>
        {list[1]["id"]}

        <h2>Array of Object</h2>

        {
            list.map((item)=><p> {item.name}</p>)
        }
    </div>
);

}
export default Object;