import { Reducer } from "react";
import { PostCardProps } from "./Components/PostCard";

interface User {
  name: string;
  age: number;
}
interface EditCardAcionPayload {
  postId: number;
  desc: string;
  date: string;
  time: string;
  name: string;
}
interface EditPostCommentData {
  postId: number;
  commentData: string;
  comment_id: number;
}
interface DeletePostComment {
  postId: number;
  comment_id: number;
}

export interface Action {
  type: string;
  payload:
    | PostCardProps
    | AddCommentActionPayload
    | number
    | EditCardAcionPayload
    | DeletePostComment
    | EditPostCommentData;
}

export interface Post {
  postId: number;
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

let postId: number;
let bookedData: number;
let addCardData: PostCardProps;
let postObject: AddCommentActionPayload;
let deleteComment: DeletePostComment;
let deletePostData: number;
let editPostData: EditCardAcionPayload;
let editPostCommentData: EditPostCommentData;

const reducer: Reducer<State, Action> = (state, action) => {
  switch (action.type) {
    case "LIKE":
      const { postId, likes } = action.payload as Record<string, any>;
      return {
        ...state,
        obj: state.obj.map((elm) => {
          if (elm.postId === postId) {
            console.log(likes, "red");
            return { ...elm, likes: likes };
          }
          return elm;
        }),
      };
    case "BOOK":
      const { bookmarks } = action.payload as Record<string, any>;
      return {
        ...state,
        obj: state.obj.map((elm) => {
          if (elm.postId === action.payload?.postId) {
            return { ...elm, bookmarks: bookmarks };
          }
          return elm;
        }),
      };
    case "ADD_CARDS":
      addCardData = action.payload as PostCardProps;
      return {
        ...state,
        obj: [addCardData, ...state.obj],
      };
    case "STATE_UPDATE":
      const data = action.payload;
      return {
        obj: data,
      };
    case "ADD_COMMENT":
      postObject = action.payload; // as AddCommentActionPayload;
      return {
        ...state,
        obj: state.obj.map((elm) => {
          console.log(elm.postId === postObject.postId, elm.comment);
          if (elm.postId === postObject.postId) {
            return { ...elm, comment: elm.comment };
          }
          return elm;
        }),
      };

    case "EDIT":
      editPostData = action.payload as EditCardAcionPayload;
      return {
        ...state,
        obj: state.obj.map((elm) => {
          if (elm.postId === editPostData.postId) {
            return {
              ...elm,
              date: editPostData.date,
              time: editPostData.time,
              name: editPostData.name,
              desc: editPostData.desc,
            };
          }
          return elm;
        }),
      };
    case "EDIT_COMMENT":
      editPostCommentData = action.payload as EditPostCommentData;
      return {
        ...state,
        obj: state.obj.map((elm) => {
          if (elm.postId == editPostCommentData.postId) {
            return {
              ...elm,
              comment: elm.comment.map((comObj) => {
                if (comObj.comment_id == editPostCommentData.comment_id) {
                  return {
                    ...comObj,
                    commentData: editPostCommentData.commentData,
                  };
                }
                return comObj;
              }),
            };
          }
          return elm;
        }),
      };
    case "DELETE_COMMENT":
      deleteComment = action.payload as DeletePostComment;
      return {
        ...state,
        obj: state.obj.map((elm) => {
          if (elm.postId === deleteComment.postId) {
            return {
              ...elm,
              comment: elm.comment.filter(
                (elm) => deleteComment.comment_id != elm.comment_id
              ),
            };
          }
          return elm;
        }),
      };
    case "DELETE_POST":
      deletePostData = action.payload as number;

      return {
        ...state,
        obj: state.obj.filter((elm) => elm.postId !== deletePostData),
      };
    default:
      return state;
  }
};

export default reducer;
