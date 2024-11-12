export const reducer = (state: any, action: any) => {
  switch (action.type) {
    case "LIKE":
      const { postId, likes } = action.payload;
      return {
        ...state,
        obj: state.obj.map((elm: any) => {
          if (elm.postId === postId) {
            return { ...elm, likes: likes };
          }
          return elm;
        }),
      };
    case "BOOK":
      const { bookmarks } = action.payload;
      return {
        ...state,
        obj: state.obj.map((elm: any) => {
          if (elm.postId === action.payload?.postId) {
            return { ...elm, bookmarks: bookmarks };
          }
          return elm;
        }),
      };
    case "ADD_CARDS":
      const addCardData = action.payload;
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
      const postObject = action.payload;
      return {
        ...state,
        obj: state.obj.map((elm: any) => {
          if (elm.postId === postObject.postId) {
            return { ...elm, comment: elm.comment };
          }
          return elm;
        }),
      };

    case "EDIT":
      const editPostData = action.payload;
      return {
        ...state,
        obj: state.obj.map((elm: any) => {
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
      const editPostCommentData = action.payload;
      return {
        ...state,
        obj: state.obj.map((elm: any) => {
          if (elm.postId == editPostCommentData.postId) {
            return {
              ...elm,
              comment: elm.comment.map((comObj: any) => {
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
      const deleteComment = action.payload;
      return {
        ...state,
        obj: state.obj.map((elm: any) => {
          if (elm.postId === deleteComment.postId) {
            return {
              ...elm,
              comment: elm.comment.filter(
                (elm: any) => deleteComment.comment_id != elm.comment_id
              ),
            };
          }
          return elm;
        }),
      };
    case "DELETE_POST":
      const deletePostData = action.payload;
      return {
        ...state,
        obj: state.obj.filter((elm: any) => elm.postId !== deletePostData),
      };
    default:
      return state;
  }
};

export default reducer;
