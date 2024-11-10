import { State } from "./reducer";
interface Link {
  [index: number]: string;
}

const links: Link = [
  "https://images.unsplash.com/photo-1618042164219-62c820f10723?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1519764622345-23439dd774f7?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1618641986557-1ecd230959aa?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1559386484-97dfc0e15539?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Ym95c3xlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1503104834685-7205e8607eb9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z2lybHN8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1586907835000-f692bbd4c9e0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGdpcmxzfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1627067227573-07bc616f46ee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGdpcmxzfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cG9zdHxlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1608725131946-c73a151f2f8a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGluc3RhZ3JhbSUyMHBvc3R8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1701706473909-8c56341741dc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8MTN8fHxlbnwwfHx8fHw%3D",
  "https://images.unsplash.com/photo-1560449606-4d10d5b87c85?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8dW5zcGFsc2h8ZW58MHx8MHx8fDA%3D",
];

const userImg =
  "https://images.unsplash.com/photo-1608725131946-c73a151f2f8a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGluc3RhZ3JhbSUyMHBvc3R8ZW58MHx8MHx8fDA%3D";

const InitialState = {
  obj: [
    // {
    //   postId: 1,
    //   date: "1/11/2023",
    //   time: "3:25",
    //   name: "Akash",
    //   comment: [
    //     {
    //       userId: "66ddd72d8838a94facda4592",
    //       userComment: "Akash comment",
    //     },
    //   ],
    //   likes: ["abcd", "efgh"],
    //   desc: "Akash description",
    //   bookmarks: ["abcd", "efgh"],
    //   userId: "66ddd72d8838a94facda4592",
    //   imgAvatar: userImg,
    //   imgUrl:
    //     "https://images.unsplash.com/photo-1618042164219-62c820f10723?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    // },
  ],
};
// const InitialState: State = {
//   obj: [
//     {cardId:1,date:'1/11/2023',time:'3:25', name: 'Intel',comment:[], liked: true,desc: 'Hellina', bookmarked: false, user: true,imgAvatar:links[5],img: links[5]},
//     {cardId:2,date:'15/10/2023',time:'9:05', name: 'ronit',comment:[], liked: false,desc: 'termide', bookmarked: true, user:true,imgAvatar:userImg,img:links[8]},
//     {cardId:3, date:'30/11/2023',time:'11:11',name: 'top',comment:[], liked: false,desc: '', bookmarked: false, user: false,imgAvatar:links[1],img: links[1]},
//     {cardId:4,date:'20/11/2023',time:'1:11', name: 'lambo',comment:[], liked: false,desc: 'trimancy ', bookmarked: false, user: false,imgAvatar:links[2],img: links[2]},
//     {cardId:5, date:'20/11/2023',time:'3:25',name: 'rols',comment:[], liked: false,desc: '',  bookmarked: false, user:true,imgAvatar:userImg,img:links[7],},
//     {cardId:6,date:'15/11/2023',time:'2:25', name: 'sunder',comment:[], liked: false,desc: 'toviel', bookmarked: false, user: false,imgAvatar:links[3],img: links[3]},
//     {cardId:7,date:'20/11/2023',time:'4:25', name: 'mercy',comment:[], liked: false,desc: 'Point', bookmarked: false, user: false,imgAvatar:userImg,img:links[4],},
//     {cardId:8,date:'20/10/2023',time:'2:55', name: 'sachin',comment:[], liked: false,desc: 'Fulltoss',  bookmarked: false, user: false,imgAvatar:links[8],img:links[5],},
//     {cardId:9, date:'2/01/2022',time:'8:00',name: 'yuvraj',comment:[], liked: false,desc: 'yorker', bookmarked: false, user:true,imgAvatar:userImg,img:links[6], },
//     {cardId:10,date:'13/05/2021',time:'3:05', name: 'cina',comment:[], liked: false,desc: 'This is cina', bookmarked: false, user:false,imgAvatar:links[10],img:'https://images.unsplash.com/photo-1618042164219-62c820f10723?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',},
//     {cardId:11, date:'20/11/2023',time:'3:25',name: 'roman',comment:[], liked: false,desc: 'roman is here',  bookmarked: false, user:true,imgAvatar:links[6],img:links[6]},
//     {cardId:12, date:'20/11/2023',time:'3:25',name: 'john cena',comment:[], liked: false,desc: 'John Cena',  bookmarked: false, user:true,imgAvatar:links[9],img:links[9]},
//     {cardId:13, date:'20/11/2023',time:'3:25',name: 'thomas',comment:[], liked: false,desc: 'tomas', bookmarked: false, user:true,imgAvatar:links[7],img:links[7]},
//     {cardId:14, date:'20/11/2023',time:'3:25',name: 'aurthor',comment:[{cardId:14,comment_id:9995,commentData:"Hard Code Comment",time_of_comment:"04:29",date_of_comment:"20/12/2023",comment_by_user:"Akash"}], liked: false,desc: 'Calling...', bookmarked: false, user:true,imgAvatar:links[10],img:links[10]},
//     // more dumy data
//     {cardId:15,date:'13/05/2021',time:'3:05', name: 'cina',comment:[], liked: false,desc: 'This is cina', bookmarked: false, user:false,imgAvatar:links[10],img:'https://images.unsplash.com/photo-1618042164219-62c820f10723?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',},
//     {cardId:16, date:'20/11/2023',time:'3:25',name: 'roman',comment:[], liked: false,desc: 'roman is here',  bookmarked: false, user:true,imgAvatar:links[6],img:links[6]},
//     {cardId:17, date:'20/11/2023',time:'3:25',name: 'john cena',comment:[], liked: false,desc: 'John Cena',  bookmarked: false, user:true,imgAvatar:links[9],img:links[9]},
//     {cardId:18, date:'20/11/2023',time:'3:25',name: 'thomas',comment:[], liked: false,desc: 'tomas', bookmarked: false, user:true,imgAvatar:links[7],img:links[7]},
//     {cardId:19, date:'20/11/2023',time:'3:25',name: 'aurthor',comment:[{cardId:14,comment_id:9995,commentData:"Hard Code Comment",time_of_comment:"04:29",date_of_comment:"20/12/2023",comment_by_user:"Akash"}], liked: false,desc: 'Calling...', bookmarked: false, user:true,imgAvatar:links[10],img:links[10]},
//     {cardId:20,date:'13/05/2021',time:'3:05', name: 'cina',comment:[], liked: false,desc: 'This is cina', bookmarked: false, user:false,imgAvatar:links[10],img:'https://images.unsplash.com/photo-1618042164219-62c820f10723?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',},
//     {cardId:21, date:'20/11/2023',time:'3:25',name: 'roman',comment:[], liked: false,desc: 'roman is here',  bookmarked: false, user:true,imgAvatar:links[6],img:links[6]},
//     {cardId:22, date:'20/11/2023',time:'3:25',name: 'john cena',comment:[], liked: false,desc: 'John Cena',  bookmarked: false, user:true,imgAvatar:links[9],img:links[9]},
//     {cardId:23, date:'20/11/2023',time:'3:25',name: 'thomas',comment:[], liked: false,desc: 'tomas', bookmarked: false, user:true,imgAvatar:links[7],img:links[7]},
//     {cardId:24, date:'20/11/2023',time:'3:25',name: 'aurthor',comment:[{cardId:14,comment_id:9995,commentData:"Hard Code Comment",time_of_comment:"04:29",date_of_comment:"20/12/2023",comment_by_user:"Akash"}], liked: false,desc: 'Calling...', bookmarked: false, user:true,imgAvatar:links[10],img:links[10]},

//   ],
// };

export { links, userImg, InitialState };
