import React, { ReactNode, createContext, useContext, useReducer } from 'react';
import reducer, { Action, State } from './reducer';
import { userImg, InitialState } from './constants';

export type TableListItem = {
  key: number;
  name: string;
  desc: string;
  created_at: string;
  imgAvatar?: string;
  img?: string;
};

interface AppProviderProps {
    children: ReactNode;
  }
interface User {
  name: string;
  age: number;
}
export interface commentItemObj{
  cardId: number
  comment_id: number;
  commentData: string;
  date_of_comment: string;
  time_of_comment: string;
  comment_by_user: string;
}
export type PostCardProps = {
  name: string;
  liked: boolean;
  bookmarked: boolean;
  cardId: number;
  img: string;
  imgAvatar: string;
  comment: commentItemObj[];
  user: boolean;
  date: string;
  time: string;
  desc: string;
};

interface Post {
  cardId: number;
  date: string;
  time: string;
  name: string;
  comment: commentItemObj[];
  liked: boolean;
  desc: string;
  bookmarked: boolean;
  user: boolean;
  imgAvatar: string;
  img: string;
  children?: User[];
}

interface contextProps {
  obj: Post[];
  handleBookmarkClick: (id: number)=> void;
  handleLikeClick: (id: number)=>void;
  createUserPost: ( values: {name: string, description: string, url: string} )=>void;
  addComment: (commentValue: string, id: number, name: string)=>void;
  updateObj: (record: TableListItem)=>void;
  editPostCommentData: (record: commentItemObj)=>void;
  DeletePostComent: (cardId: number, commentId: number) => void;
  DeletePostObj: (id: number)=>void;
  userImg: string;
}

const AppContext = createContext<contextProps | null>(null);

const initialState=InitialState;

const AppProvider: React.FC<AppProviderProps> = ({ children }:AppProviderProps) => {
  const [state, dispatch] = useReducer<React.Reducer<State, Action>>(reducer, initialState);

  const handleLikeClick = (id: number) => {
    console.log("clicked");
    dispatch({
      type: 'LIKE',
      payload: id,
    });
  };

  const handleBookmarkClick = (id: number) => {
    dispatch({
      type: 'BOOK',
      payload: id,
    });
    // console.log(...state.obj);
  };

  const getRandomInt = (min: number, max: number) => {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const createUserPost = (values: { name: string; description: string; url: string }) => {
    const currentDate = new Date();
    const month = currentDate.getMonth() + 1;
    const date = currentDate.getDate() + '/' + month + '/' + currentDate.getFullYear();
    const time = currentDate.getHours() + ':' + currentDate.getMinutes();
    const randomNum = getRandomInt(state.obj.length, 100000);

    const newObj: Post = {
      cardId: randomNum,
      date: date,
      time: time,
      name: values.name,
      comment: [],
      liked: false,
      desc: values.description,
      bookmarked: false,
      user: true,
      img: values.url,
      imgAvatar: values.url,
      children: [],
    };
    dispatch({ type: 'ADD_CARDS', payload: newObj });
    console.log('Form akash:', state);
  };

  const addComment = (commentData: string, id: number, name: string) => {
    const currentDate = new Date();
  const month = currentDate.getMonth() + 1;
  const date_of_comment = currentDate.getDate() + '/' + month + '/' + currentDate.getFullYear();
  const time_of_comment = currentDate.getHours() + ':' + currentDate.getMinutes();

  const randomNum = getRandomInt(state.obj.length, 10000);

  const commentObj: commentItemObj = {
    cardId: id,
    comment_id: randomNum,
    commentData: commentData,
    date_of_comment: date_of_comment, 
    time_of_comment: time_of_comment,
    comment_by_user: name,
  };

  dispatch({
    type: 'ADD_COMMENT',
    payload: commentObj,
    
  });
  };

  const updateObj = (record: TableListItem) => {
    const currentDate = new Date();
    const month = currentDate.getMonth() + 1;
console.log(record);

    const date = currentDate.getDate() + '/' + month + '/' + currentDate.getFullYear();
    const time = currentDate.getHours() + ':' + currentDate.getMinutes();
    const name = record.name;
    const desc = record.desc;
    const cardId = record.key;
      dispatch({
        type: "EDIT", 
        payload:{
          cardId: cardId,
          date: date,
          time: time,
          name: name,
          desc: desc,
        },
      });
  };
  const editPostCommentData = (record: commentItemObj)=>{
    dispatch({
      type: "EDIT_COMMENT",
      payload: {
        cardId: record.cardId,
        commentData: record.commentData,
        comment_id: record.comment_id,
      }
    })

  }
  const DeletePostComent = (cardId: number, commentId: number)=>{
    dispatch({
      type: "DELETE_COMMENT",
      payload: {
        cardId: cardId,
        comment_id: commentId,
      }
    })
  }
  const DeletePostObj = (id: number) => {
    dispatch({ type: 'DELETE_POST', payload: id });
  };

  return (
    <AppContext.Provider
      value={{ ...state, handleLikeClick, handleBookmarkClick, createUserPost, addComment,updateObj,editPostCommentData,DeletePostComent, DeletePostObj, userImg }}
    >
      {children}
    </AppContext.Provider>
  );
};

const useGlobalContext = () => {
  const listContext =  useContext(AppContext);
    if(!listContext){
        throw new Error("useTodos used outside of provider");
    }
    return listContext;
};

export { AppContext, AppProvider, useGlobalContext };
