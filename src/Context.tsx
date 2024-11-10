import React, { createContext, useContext, useReducer } from "react";
import reducer, { Action, State } from "./reducer";
import { userImg, InitialState } from "./constants";
import { PostCardProps } from "./Components/PostCard";

interface AllFunction {
  obj: Record<string, any>[];
  handleLikeClick: (postId: string, likes: Record<string, any>[]) => void;
  handleBookmarkClick: (
    postId: string,
    bookmarks: Record<string, any>[]
  ) => void;
  createUserPost: (args: any) => void;
  addComment: (args: any) => void;
  editPostCommentData: (args: any) => void;
  DeletePostComent: (cardId: number, commentId: number) => void;
  DeletePostObj: (args: any) => void;
  userImg: string;
  stateUpdate: (args: any) => void;
}

const AppContext = createContext<AllFunction | null>(null);

const initialState = InitialState;

const AppProvider: React.FC<any> = ({ children }) => {
  const [state, dispatch] = useReducer<React.Reducer<State, Action>>(
    reducer,
    initialState
  );

  const handleLikeClick = (postId: string, likes: Record<string, any>[]) => {
    dispatch({
      type: "LIKE",
      payload: { postId, likes },
    });
  };

  const handleBookmarkClick = (
    postId: string,
    bookmarks: Record<string, any>[]
  ) => {
    dispatch({
      type: "BOOK",
      payload: { postId, bookmarks },
    });
  };

  const createUserPost = (data: any) => {
    const newObj: PostCardProps = {
      postId: data.postId,
      date: data.date,
      time: data.time,
      name: data.name,
      comment: data.comment,
      likes: data.likes,
      desc: data.desc,
      bookmarks: data.bookmarks,
      imgUrl: data.imgUrl,
      imgAvatar: data.imgAvatar,
      userId: data.userId,
    };
    dispatch({ type: "ADD_CARDS", payload: newObj });
  };

  const stateUpdate = (data: Record<string, any>) => {
    dispatch({ type: "STATE_UPDATE", payload: data });
  };

  const addComment = (data: Record<string, any>) => {
    dispatch({
      type: "ADD_COMMENT",
      payload: data,
    });
  };

  const editPostCommentData = (record: Record<string, any>) => {
    dispatch({
      type: "EDIT_COMMENT",
      payload: {
        cardId: record.cardId,
        commentData: record.commentData,
        comment_id: record.comment_id,
      },
    });
  };
  const DeletePostComent = (cardId: number, commentId: number) => {
    dispatch({
      type: "DELETE_COMMENT",
      payload: {
        cardId: cardId,
        comment_id: commentId,
      },
    });
  };
  const DeletePostObj = (id: number) => {
    dispatch({ type: "DELETE_POST", payload: id });
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        handleLikeClick,
        handleBookmarkClick,
        createUserPost,
        addComment,
        editPostCommentData,
        DeletePostComent,
        DeletePostObj,
        userImg,
        stateUpdate,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

const useGlobalContext = () => {
  const listContext = useContext(AppContext);
  if (!listContext) {
    throw new Error("usedPosts used outside of provider");
  }
  return listContext;
};

export { AppContext, AppProvider, useGlobalContext };
