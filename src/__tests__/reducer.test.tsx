import reducer, { State, Action } from '../reducer'; // Replace './yourReducerFile' with the correct path to your reducer file

describe('Reducer Tests', () => {
  let initialState: State;

  beforeEach(() => {
    initialState = {
      obj: [
        // Sample initial state objects
        {
          cardId: 1,
          date: '2023-12-22',
          time: '10:00',
          name: 'Post 1',
          comment: [],
          liked: false,
          desc: 'Description of post 1',
          bookmarked: false,
          user: true,
          imgAvatar: 'avatar1.jpg',
          img: 'post1.jpg',
        },
        {
          cardId: 2,
          date: '2023-12-23',
          time: '11:00',
          name: 'Post 2',
          comment: [
            {
              cardId: 2,
              comment_id: 1,
              commentData: 'Comment 1 for Post 2',
              date_of_comment: '2023-12-23',
              time_of_comment: '11:05',
              comment_by_user: 'User1',
            },
          ],
          liked: false,
          desc: 'Description of post 2',
          bookmarked: false,
          user: false,
          imgAvatar: 'avatar2.jpg',
          img: 'post2.jpg',
        },
      ],
    };
  });

  it('should handle LIKE action', () => {
    const action: Action = { type: 'LIKE', payload: 1 }; // Assuming payload is a cardId
    const newState = reducer(initialState, action);

    expect(newState.obj[0].liked).toBe(true);
  });

  it('should handle BOOK action', () => {
    const action: Action = { type: 'BOOK', payload: 2 }; // Assuming payload is a cardId
    const newState = reducer(initialState, action);

    expect(newState.obj[1].bookmarked).toBe(true);
  });

  it('should handle ADD_CARDS action', () => {
    const newCardData = {
      cardId: 3,
      date: '2023-12-24',
      time: '12:00',
      name: 'Post 3',
      comment: [],
      liked: false,
      desc: 'Description of post 3',
      bookmarked: false,
      user: false,
      imgAvatar: 'avatar3.jpg',
      img: 'post3.jpg',
    };
    const action: Action = { type: 'ADD_CARDS', payload: newCardData };
    const newState = reducer(initialState, action);

    expect(newState.obj.length).toBe(initialState.obj.length + 1);
    expect(newState.obj[0]).toEqual(newCardData);
  });
  it('should handle ADD_COMMENT action', () => {
    const newCommentData = {
      cardId: 1,
      comment_id: 1,
      commentData: 'New comment for Post 1',
      date_of_comment: '2023-12-22',
      time_of_comment: '10:05',
      comment_by_user: 'User2',
    };
    const action: Action = { type: 'ADD_COMMENT', payload: newCommentData };
    const newState = reducer(initialState, action);

    expect(newState.obj[0].comment.length).toBe(initialState.obj[0].comment.length + 1);
    expect(newState.obj[0].comment[0]).toEqual(newCommentData);
  });

  it('should handle EDIT action', () => {
    const editPostData = {
      cardId: 1,
      date: '2023-12-22',
      time: '10:00',
      name: 'Edited Post 1',
      desc: 'Edited description of post 1',
    };
    const action: Action = { type: 'EDIT', payload: editPostData };
    const newState = reducer(initialState, action);

    expect(newState.obj[0].name).toBe(editPostData.name);
    expect(newState.obj[0].desc).toBe(editPostData.desc);
  });

  it('should handle DELETE_COMMENT action', () => {
    const deleteCommentData = {
      cardId: 2,
      comment_id: 1,
    };
    const action: Action = { type: 'DELETE_COMMENT', payload: deleteCommentData };
    const newState = reducer(initialState, action);

    expect(newState.obj[1].comment.length).toBe(initialState.obj[1].comment.length - 1);
    expect(newState.obj[1].comment.find((comment) => comment.comment_id === deleteCommentData.comment_id)).toBeUndefined();
  });

  it('should handle DELETE_POST action', () => {
    const deletePostId = 2;
    const action: Action = { type: 'DELETE_POST', payload: deletePostId };
    const newState = reducer(initialState, action);

    expect(newState.obj.length).toBe(initialState.obj.length - 1);
    expect(newState.obj.find((post) => post.cardId === deletePostId)).toBeUndefined();
  });
});
