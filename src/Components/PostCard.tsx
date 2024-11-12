import React, { useState } from "react";
import {
  Card,
  Row,
  Col,
  Button,
  Input,
  List,
  Modal,
  Typography,
  Tooltip,
  message,
  Skeleton,
  Avatar,
  Divider,
} from "antd";
import {
  HeartOutlined,
  MessageOutlined,
  BookOutlined,
  HeartFilled,
  BookFilled,
  DeleteOutlined,
  CloseCircleOutlined,
  HighlightOutlined,
} from "@ant-design/icons";
import { useGlobalContext } from "../Context";
import InfiniteScroll from "react-infinite-scroll-component";

const { Meta } = Card;

export interface commentItemObj {
  commentId: string;
  userId: string;
  userComment: string;
  commentorName: string;
  imgAvatar?: string;
  date_of_comment: string;
  time_of_comment: string;
}

export type PostCardProps = {
  postId: any;
  name: string;
  likes: Record<string, any>;
  bookmarks: Record<string, any>;
  imgUrl: string;
  imgAvatar: string;
  comment: commentItemObj[];
  date: string;
  time: string;
  desc: string;
  userId: string;
};

const PostCard: React.FC<PostCardProps> = (props) => {
  const { imgAvatar, date, time, desc, imgUrl, name } = props;
  const { handleLikeClick, handleBookmarkClick, addComment, DeletePostObj } =
    useGlobalContext();

  const [comment, setComment] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [comments, setComments] = useState(props.comment);
  const [likes, setLikes] = useState(props?.likes);
  const [bookmarks, setBookmarks] = useState(props?.bookmarks);
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const likePost = async (post: Record<string, any>) => {
    const loadingMessage = message.loading("Processing...", 0);
    try {
      const response = await fetch(
        `${process.env.API_URL}/api/users/likePost?userId=${userId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
          body: JSON.stringify(post),
        }
      );

      if (response.ok) {
        const data = await response.json();
        setLikes(data.postUpdate?.likes);
        console.log(data?.postUpdate?.postId, data?.postUpdate?.likes);
        handleLikeClick(data?.postUpdate?.postId, data?.postUpdate?.likes);
        message.success(
          `post ${
            data?.postUpdate?.likes?.includes(userId) ? "liked" : "unliked"
          } successfully`
        );
      }
    } catch (error) {
      console.error("error in creating post:", error);
    } finally {
      loadingMessage();
    }
  };

  const bookmarkPost = async (post: Record<string, any>) => {
    const loadingMessage = message.loading("Processing...", 0);
    try {
      const response = await fetch(
        `${process.env.API_URL}/api/users/bookmarkPost?userId=${userId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
          body: JSON.stringify(post),
        }
      );

      if (response.ok) {
        const data = await response.json();
        setBookmarks(data?.postUpdate?.bookmarks);
        handleBookmarkClick(
          data?.postUpdate?.postId,
          data?.postUpdate?.bookmarks
        );
        message.success(
          `post ${
            data?.postUpdate?.bookmarks.includes(userId)
              ? "bookmarked"
              : "removed from bookmarks"
          } successfully`
        );
      }
    } catch (error) {
      console.error("error in creating post:", error);
    } finally {
      loadingMessage();
    }
  };

  const commentPost = async () => {
    const loadingMessage = message.loading("Processing...", 0);
    try {
      const response = await fetch(
        `${process.env.API_URL}/api/users/commentPost?userId=${userId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
          body: JSON.stringify({ ...props, userComment: comment }),
        }
      );
      if (response.ok) {
        const data = await response.json();
        addComment(data);
        setComments(data.comment);
        setComment("");
        setShowInput(false);
        message.success("Comment Post Successfully");
      }
    } catch (error) {
      console.error("error in creating post:", error);
    } finally {
      loadingMessage();
    }
  };

  const updateComment = async (value: any, item: any) => {
    const loadingMessage = message.loading("Processing...", 0);
    try {
      const response = await fetch(
        `${process.env.API_URL}/api/users/updateComment?userId=${userId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
          body: JSON.stringify({ ...item, ...props, userComment: value }),
        }
      );
      if (response.ok) {
        const data = await response.json();
        setComments(data.comment);
        addComment(data);
        message.success("Comment updated Successfully");
      }
    } catch (error) {
      console.error("error in creating post:", error);
    } finally {
      loadingMessage();
    }
  };

  const deletePostComment = async (item: Record<string, any>) => {
    const loadingMessage = message.loading("Processing...", 0);
    try {
      const response = await fetch(
        `${process.env.API_URL}/api/users/deletePostComment?userId=${userId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
          body: JSON.stringify({ ...item, postId: props.postId }),
        }
      );
      if (response.ok) {
        const data = await response.json();
        setComments(data.comment);
        addComment(data);
        message.success("Comment deleted Successfully");
      }
    } catch (error) {
      console.error("error in deleting post:", error);
    } finally {
      loadingMessage();
    }
  };

  const deletePost = async (post: Record<string, any>) => {
    const loadingMessage = message.loading("Processing...", 0);
    try {
      const response = await fetch(
        `${process.env.API_URL}/api/users/deletePost?userId=${userId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
          body: JSON.stringify(post),
        }
      );

      if (response.ok) {
        const data = await response.json();
        DeletePostObj(data?.post?.postId);
        message.success(data.message);
      }
    } catch (error) {
      console.error("error in deleting post:", error);
    } finally {
      loadingMessage();
    }
  };

  const handleCommentDelete = (item: Record<string, any>) => {
    Modal.confirm({
      title: "Are you sure you want to Delete this Comment",
      okText: "Yes",
      okType: "danger",
      onOk: () => {
        deletePostComment(item);
      },
    });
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
              onClick={() => likePost(props)}
              icon={
                likes.includes(userId) ? (
                  <HeartFilled value="4" style={{ color: "red" }} />
                ) : (
                  <HeartOutlined />
                )
              }
            >
              {likes?.length > 0 ? " " + likes?.length : ""}
            </Button>
          </Tooltip>,

          <Tooltip placement="topLeft" title="comment">
            <Button
              aria-label="comment"
              type="text"
              onClick={() => setShowInput((pre) => !pre)}
              icon={<MessageOutlined />}
            >
              {comments?.length == undefined ? "" : " " + comments?.length}
            </Button>
          </Tooltip>,
          <Tooltip placement="topLeft" title="bookmark">
            <Button
              aria-label="bookmark"
              type="text"
              onClick={() => bookmarkPost(props)}
              icon={
                bookmarks.includes(userId) ? (
                  <BookFilled style={{ color: "blue" }} />
                ) : (
                  <BookOutlined />
                )
              }
            >
              {bookmarks.length > 0 ? " " + bookmarks.length : ""}
            </Button>
          </Tooltip>,
          props.userId === userId && (
            <Tooltip placement="topLeft" title="Delete">
              <Button
                aria-label="delete"
                type="text"
                onClick={() => deletePost(props)}
                icon={<DeleteOutlined />}
              />
            </Tooltip>
          ),
        ].filter(Boolean)}
        style={{
          marginLeft: 10,
          marginRight: 10,
          maxWidth: 400,
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          marginTop: 5,
        }}
      >
        <Row
          style={{
            marginBottom: "10px",
            display: "flex",
            flexDirection: "row",
          }}
        >
          <Col span={24}>
            <Meta
              data-testid="post-name"
              avatar={
                <img
                  style={{
                    borderRadius: "50%",
                    width: "30px",
                    marginBottom: -7,
                  }}
                  src={imgAvatar}
                  alt="Profile"
                />
              }
              title={name}
              description={
                <div>
                  {date} || {time}{" "}
                </div>
              }
            />
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <img
              data-testid="post-image"
              alt="postImage"
              style={{ width: "100%" }}
              src={imgUrl}
            />
          </Col>
        </Row>
        {desc != "" && (
          <span
            data-testid="post-description"
            style={{ color: "grey", fontFamily: "source-code-pro" }}
          >
            description ~ <br />
            <span style={{ fontWeight: "bold" }}> {props.desc}</span>
          </span>
        )}
        <br />

        {comments?.length > 0 && (
          <>
            <Typography.Title level={5} type="secondary" underline>
              Comments ~
            </Typography.Title>
            <div
              id="scrollableDiv"
              style={{
                height: 200,
                overflow: "auto",
                padding: "0 16px",
              }}
            >
              <InfiniteScroll
                dataLength={comments?.length}
                next={() => console.log("hello infinite")}
                hasMore={50 < 50}
                loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
                endMessage={<Divider plain>It is all, nothing more 🤐</Divider>}
                scrollableTarget="scrollableDiv"
              >
                <List
                  itemLayout="horizontal"
                  dataSource={comments}
                  renderItem={(item) => (
                    <List.Item
                      actions={[
                        (props.userId === userId || item.userId == userId) && (
                          <a
                            key="list-loadmore-more"
                            onClick={() => handleCommentDelete(item)}
                          >
                            <DeleteOutlined
                              style={{ color: "red", fontSize: 12 }}
                            />
                          </a>
                        ),
                      ]}
                    >
                      {/* <Skeleton avatar title={false} loading={item.loading} active> */}
                      <List.Item.Meta
                        avatar={<Avatar src={item.imgAvatar} />}
                        title={item.commentorName}
                        description={
                          <Tooltip title={item.userComment} placement="topLeft">
                            <Typography.Paragraph
                              editable={
                                (props.userId === userId ||
                                  item.userId === userId) && {
                                  icon: <HighlightOutlined />,
                                  tooltip: "click to edit text",
                                  text: item.userComment,
                                  onChange: (value) => {
                                    updateComment(value, item);
                                  },
                                }
                              }
                              ellipsis={{ rows: 2 }}
                            >
                              {item.userComment}
                            </Typography.Paragraph>
                          </Tooltip>
                        }
                      />
                      {/* </Skeleton> */}
                    </List.Item>
                  )}
                  style={{ marginBottom: 5 }}
                />
              </InfiniteScroll>
            </div>
          </>
        )}

        {showInput && (
          <Row style={{ display: "flex", flexDirection: "row" }}>
            <Col span={23}>
              <Input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Enter your comment"
              />
            </Col>
            <Col
              style={{
                padding: 5,
                marginTop: 5,
                width: "90%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Button
                style={{ maxWidth: 200, backgroundColor: "gray" }}
                onClick={() => setShowInput(false)}
              >
                <CloseCircleOutlined style={{ color: "white" }} />
              </Button>

              <Button type="primary" onClick={commentPost} aria-label="send">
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
