import React, { useState } from 'react';
import { Card, Row, Col, Button, Input, List, Modal, Typography, Tooltip  } from 'antd';
import {
  HeartOutlined,
  MessageOutlined,
  BookOutlined,
  HeartFilled,
  BookFilled,
  DeleteOutlined,
  CaretUpOutlined,
  CaretDownOutlined,
  CloseCircleOutlined ,
  EditOutlined
} from '@ant-design/icons';
import { useGlobalContext } from '../Context';

const { Meta } = Card;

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

const PostCard: React.FC<PostCardProps> = (props) => {
  const {Text} = Typography;
  const {
    handleLikeClick,
    handleBookmarkClick,
    addComment,
    DeletePostObj,
    editPostCommentData,
    DeletePostComent
  } = useGlobalContext();
  const [comment, setComment] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [commentValue, setCommentValue] = useState<number>(1);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const DeletePost = () => {
    DeletePostObj(props.cardId);
  };

  const handleCommentClick = () => {
    if(showInput== true) setShowInput(false);
    else setShowInput(true);
  };
  const handleSendComment = () => {
    if(comment != "")
    {
    addComment(comment, props.cardId, props.name);
    console.log('Comment sent:', comment);
    console.log(props.comment.map((elm)=>elm.commentData));
    }
    setComment('');
    setShowInput(false);
  }
  const handleExpand = (item:string) => {
    setExpandedItem(expandedItem === item ? null : item);
  };

  const [isEditingComment, setIsEditingComment] = useState<boolean>(false);
    const [editingCommentData, setEditingCommentData] = useState<commentItemObj | null>(null);
    const commentId:number[]=[];
    const [error, setError] = useState('');

  const handleCommentEdit = (comments:commentItemObj[], commentId: number) => {
    console.log(comments?.filter(elm => elm?.comment_id == commentId));
    const foundComment = comments.find((elm) => elm.comment_id === commentId);
    if (foundComment) {
      setEditingCommentData(foundComment);
    }
    setIsEditingComment(true);
    
}
const handleCommentDelete = (cardId: number, commentId: number) => {
  Modal.confirm({
      title: 'Are you sure you want to Delete this Comment',
      okText:'Yes',
      okType:'danger',
      onOk:()=>{
        DeletePostComent(cardId , commentId);
      }
  })
  console.log("comment deleted hello" );
}
  function fun(item:string,index:number){
    if(index <= commentValue)
    return (
      <List.Item onClick={() => handleExpand(item)} 
      data-testid="collapsed-comment"
      style={{
        display: "flex",
        flexWrap: "wrap",
        whiteSpace: "normal",}}>
          <div style={{width:"100%",overflow: 'hidden',textOverflow: 'ellipsis', display:'flex',flexDirection:'row',justifyContent:'space-between'}}>
            <div style={{ cursor: 'pointer'}}>
              {expandedItem === item ? item : item.length < 30? item: `${item.slice(0, 30)}...`}
            </div>
            <div style={{width:50, display:'flex',justifyContent:'space-around'}}>
            <span>
            <EditOutlined style={{color:"blue",fontSize:12}} onClick={() =>{ handleCommentEdit(props.comment, commentId[index])}}/>
            </span>
            <span>
            <DeleteOutlined style={{color:"red",fontSize:12}} onClick={() =>{ handleCommentDelete(props.cardId, commentId[index])}}/>
            </span>
            </div>
          </div>
        </List.Item>
      );
  }
  
  const toggleContent = () => {
    if (!showMore) setCommentValue(100);
    else setCommentValue(1);
    setShowMore(!showMore);
  };

  return (
    <>
       <Card 
       data-testid="post-card"
       actions={[
        <Tooltip placement="topLeft" title="like">
           <Button
      aria-label="Like"
          type="text"
          onClick={()=>handleLikeClick(props.cardId)}
          icon={props.liked ? <HeartFilled value='4' style={{ color: 'red' }} /> : <HeartOutlined />}
        >{props.liked? ' 1':''}</Button>
          </Tooltip>,
      
      <Tooltip placement="topLeft" title="comment">
        <Button
        aria-label="comment"
        type="text"
        onClick={handleCommentClick}
        icon={<MessageOutlined />}
        >{props.comment.length? ' '+props.comment.length:''}</Button>
        </Tooltip>,
        <Tooltip placement="topLeft" title="bookmark">
      <Button
      aria-label="bookmark"
          type="text"
          onClick={()=>handleBookmarkClick(props.cardId)}
          icon={props.bookmarked ? <BookFilled style={{ color: 'blue' }} /> : <BookOutlined />}
          >{props.bookmarked?' 1':''}</Button>
          </Tooltip>,
        props.user&&(
          <Tooltip placement="topLeft" title="Delete">
          <Button
          aria-label="delete"
          type="text"
          onClick={DeletePost}
          icon={<DeleteOutlined  />}
        /></Tooltip>),
        
        ].filter(Boolean)} style={{ marginLeft: 10, marginRight:10,maxWidth: 400, display:'flex', justifyContent:'center',flexDirection:'column', marginTop:5}}
        >
      <Row style={{ marginBottom: '10px', display:'flex',flexDirection:'row' }}>
        <Col span={24}>
          <Meta
          data-testid="post-name"
            avatar={<img  style={{ borderRadius: '50%', width: '30px', marginBottom:-7 }} src={props.imgAvatar} alt="Profile"  />}
            title={props.name} description={<div>{props.date} || {props.time} </div>}
          />
        </Col>
      </Row>
      <Row>
        <Col span={24}>
          <img data-testid="post-image" alt="postImage" style={{ width: '100%' }} src={props.img}/>
          </Col>
      </Row>
      {props.desc != ''  && <span data-testid="post-description" style={{color:'grey',fontFamily: "source-code-pro"}}>description ~ <br/><span style={{fontWeight:'bold'}}> {props.desc}</span></span>}
      <br/>
      {props.comment.length>=1? <span style={{color:'grey',fontFamily: "source-code-pro"}}>Comments :~</span>:<></>}
      {props.comment.length>0 ? 
      <List
      data-testid="comment-list"
      // bordered
      dataSource={
        props.comment.map((elm)=>{
          commentId.push(elm.comment_id);
          return elm.commentData
        })}
    renderItem={fun}
    style={{marginBottom:5}}
    />
    :
    <></>
    
    }
    <Modal
                title="Edit post Comment"
                open={isEditingComment}
                onCancel={()=>{
                  setError('');
                  setIsEditingComment(false);
                }}
                okText="Save"
                onOk={()=>{
                  if (!editingCommentData || !editingCommentData.commentData.trim()) {
                    setError('  Comment cannot be empty!');
                  } else {
                    editPostCommentData(editingCommentData);
                    setIsEditingComment(false);
                    setError('')
                  }
                }}
                >
                  <label htmlFor="commentField">
                     <Text strong style={{ color: '#1890ff', fontSize: '16px' }}>
                      Edit Comment
                      {error && <Text type="danger">{error}</Text>}
                       </Text>
                   </label>
                    <Input
                    placeholder="Commet here"
                    value={editingCommentData?.commentData} 
                    onChange={(e)=>{
                      setEditingCommentData((pre):commentItemObj | null=>{
                            if(pre){
                            return {...pre, commentData: e.target.value}
                            }return null;
                        });
                    }}>
                    </Input>
                    

                </Modal>
      {props.comment.length<=2?<></>:<Button style={{marginTop:5,border:"none", padding:0, color:"gray",outline:"none",boxShadow: "none",
      cursor: "pointer",}} onClick={toggleContent}>{showMore ? <span>Show less <CaretUpOutlined /></span>: <span>Show more <CaretDownOutlined /></span>}</Button>} 
      {showInput && (
        <Row style={{ display: 'flex', flexDirection: 'row' }}>
          
          <Col span={23}>
            <Input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Enter your comment"
            />
          </Col>
          <Col style={{padding:5,marginTop:5,width:"90%",display:"flex", justifyContent:"space-between", alignItems:"center"}}>
          <Button style={{maxWidth:200,backgroundColor: "gray"}} onClick={()=>setShowInput(false)}>
          <CloseCircleOutlined style={{color: "white"}}/>
            </Button>
          
            <Button type="primary" onClick={handleSendComment} aria-label="send">
              Post
            </Button>
            
          </Col>
        </Row>
      )}
      
    </Card>
    
    </>
  );
};

export default PostCard;
