import { Reducer } from 'react';

interface User {
  name: string;
  age: number;
}

interface AddCardsActionPayload {
  cardId: number;
  date: string;
  time: string;
  name: string;
  comment: AddCommentActionPayload[];
  liked: boolean;
  desc: string;
  bookmarked: boolean;
  user: boolean;
  imgAvatar: string;
  img: string;
  children?: User[];
}
interface AddCommentActionPayload {
  cardId: number;
  comment_id: number;
  commentData: string;
  date_of_comment: string;
  time_of_comment: string;
  comment_by_user: string;
}
interface EditCardAcionPayload {
  cardId: number;
  desc: string;
  date: string;
  time: string;
  name: string;
}
interface EditPostCommentData {
  cardId: number;
  commentData: string;
  comment_id: number;
}
interface DeletePostComment {
  cardId: number;
  comment_id: number;
}

export interface Action {
  type: string;
  payload: 
    | AddCardsActionPayload 
    | AddCommentActionPayload 
    | number
    | EditCardAcionPayload
    | DeletePostComment
    | EditPostCommentData
}

export interface Post {
  cardId: number;
  date: string;
  time: string;
  name: string;
  comment: AddCommentActionPayload[];
  liked: boolean;
  desc: string;
  bookmarked: boolean;
  user: boolean;
  imgAvatar: string;
  img: string;
  children?: User[];
}

export interface State {
  obj: Post[];
}

  let cardId: number;
  let bookedData: number;
  let addCardData: AddCardsActionPayload;
  let commentData: AddCommentActionPayload;
  let deleteComment: DeletePostComment;
  let deletePostData: number;
  let editPostData: EditCardAcionPayload;
  let editPostCommentData : EditPostCommentData;


const reducer: Reducer<State, Action> = (state, action) => {
  switch (action.type) {
    
    case 'LIKE':
      cardId  = action.payload as number;
      return {
        ...state,
        obj: state.obj.map((elm) => {
          if (elm.cardId === cardId) {
            return { ...elm, liked: !elm.liked };
          }
          return elm;
        }),
      };
    case 'BOOK':
      bookedData = action.payload as number;
      return {
        ...state,
        obj: state.obj.map((elm) => {
          if (elm.cardId === bookedData) {
            return { ...elm, bookmarked: !elm.bookmarked };
          }
          return elm;
        }),
      };
    case 'ADD_CARDS':
      addCardData = action.payload as AddCardsActionPayload;
      return {
        ...state,
        obj: [addCardData, ...state.obj ],
      };
    case 'ADD_COMMENT':
      commentData = action.payload as AddCommentActionPayload;
      return {
        ...state,
        obj: state.obj.map((elm) => {
          if (elm.cardId === commentData.cardId) {
            return { ...elm, comment: [commentData, ...elm.comment ],};
          }
          return elm;
        }),
      };

    case 'EDIT':
      editPostData = action.payload as EditCardAcionPayload;
      return{
        ...state,
        obj: state.obj.map((elm) => {
          if (elm.cardId === editPostData.cardId) {
            console.log("eidtPostData "+ editPostData.name);
            
            return { 
              ...elm,
              date:editPostData.date, 
              time:editPostData.time, 
              name:editPostData.name, 
              desc: editPostData.desc
            };
          }
          return elm;
        }),
      }
      case "EDIT_COMMENT":
        editPostCommentData = action.payload as EditPostCommentData;
        return {
          ...state,
          obj: state.obj.map((elm)=>{
            if(elm.cardId == editPostCommentData.cardId){
              return {
                ...elm,
                comment: elm.comment.map((comObj)=>{
                  if(comObj.comment_id == editPostCommentData.comment_id){
                    console.log(comObj.comment_id);
                    return {...comObj, commentData: editPostCommentData.commentData};
                  }
                  return comObj;
                })
              }
            }
            return elm;
          })
        };
      case "DELETE_COMMENT":
        deleteComment = action.payload as DeletePostComment;
      return {
        ...state,
        obj: state.obj.map((elm) => {
          if (elm.cardId === deleteComment.cardId) {
            return { ...elm, comment: elm.comment.filter((elm)=> deleteComment.comment_id != elm.comment_id  )};
          }
          return elm;
        }),
      };
    case 'DELETE_POST':
      deletePostData = action.payload as number;
    
      return {
        ...state,
        obj: state.obj.filter((elm) => elm.cardId !== deletePostData),
      };
    default:
      return state;
  }
};

export default reducer;
