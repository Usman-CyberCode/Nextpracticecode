// // type Studentpageprop={
// //     params: Promise<{
// //         id:string;
// //     }>;
// // };
// // const students = [
// //     { id: "1", name: "Usman", age: 18 },
// //     { id: "2", name: "Ali", age: 19 },
// //     { id: "3", name: "Ahmed", age: 20 },
// // ];
// // export default async function Student ({params,}:Studentpageprop){



// //     const { id } = await params;

// //  const student = students.find((item) => item.id === id);

// //     return (
// //         <main>
// //             <h1>Student Profile</h1>

// //             {student ? (
// //                 <>
// //                     <h2>Name: {student.name}</h2>
// //                     <p>Age: {student.age}</p>
// //                 </>
// //             ) : (
// //                 <h2>Student Not Found</h2>
// //             )}
// //         </main>
// //     );
// // }
// type Studentprop = {
//     params: Promise<{
//         id: string;
//     }>;
// };
// const students = [
//     { id: "1", name: "usman", age: "10" },
//     { id: "2", name: "Tahir", age: "29" },
// ];
// export default async function Studentdata({params,}:Studentprop){
//     const { id } = await params;
//     const student = students.find((item)=>item.id ===id);
//     return(
//         <main>
//             {  student ? (
//                 <>
//                 <h1>Name: {student.name}</h1>
//                 <h4>Age:{student.age}</h4>
//                 </>
//             ):
//             (
//                 <h2>not found</h2>
//             )

//             }
//         </main>

//     );
// }
import { notFound } from "next/navigation";
type studentprop = {
    params: Promise<{
        id: string;
    }>;
};
const students = [
    { id: "4", name: "ali", Age: "87" },
    { id: "3", name: "bashir", Age: "81" },
    { id: "2", name: "talha", Age: "43" },

];
export default async function({params,}:studentprop){
    const {id} = await params;
    const student= students.find((item)=>item.id===id);
    // throw new Error("something Went wrong");
    if(!student){
        notFound();
    }
    return(
        <main>
            { student ? (
                <>
                <h1>Name:{student.name}</h1>
                <h4>Age:{student.Age}</h4>
               </>)
                :(
                    <h4>student not found</h4>
                )
            }

        </main>

    );

}