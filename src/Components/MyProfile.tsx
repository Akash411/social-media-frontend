import React, { useEffect, useState } from "react";
import { useGlobalContext } from "../Context.js";
import FNav from "./FooterNav.tsx";
import HNav from "./NavBar.tsx";
import SiderNav from "./SiderNav.tsx";
import { useMediaQuery } from "react-responsive";
import PostCard from "./PostCard.tsx";
import { Layout, theme, Input, Button, message } from "antd";
import Meta from "antd/es/card/Meta";

const { Header, Content } = Layout;

const MyProfile: React.FC = () => {
  const { obj, userImg, stateUpdate } = useGlobalContext();
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const userId = localStorage.getItem("userId");
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const [editable, setEditable] = useState(false);
  const [inputValue, setInputValue] = useState("abc");

  const toggleEditable = () => {
    setEditable(!editable);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  const handleSave = () => {
    setEditable(false);
  };

  const myAllPosts = async () => {
    const loadingMessage = message.loading("Processing...", 0);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${process.env.API_URL}/api/users/myAllPosts?userId=${userId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log(data);
        stateUpdate(data.reverse());
        message.success("posts fetch successfully");
      } else {
        message.error("fetch posts failed");
      }
    } catch (error) {
      console.error("Error during fetching:", error);
    } finally {
      loadingMessage();
    }
  };

  useEffect(() => {
    myAllPosts();
  }, []);

  return (
    <>
      <SiderNav value={7} />
      {isMobile && <HNav />}
      <Layout style={{ marginBottom: 40 }}>
        <Layout className="site-layout">
          <Header style={{ padding: 0, background: colorBgContainer }} />
          <div
            style={{
              marginTop: 20,
              marginBottom: 5,
              fontSize: 25,
              fontWeight: "normal",
              marginLeft: 20,
              display: "flex",
            }}
          >
            <Meta
              avatar={
                <img
                  style={{
                    borderRadius: "50%",
                    width: "30px",
                    marginBottom: -7,
                  }}
                  src={userImg}
                  alt="Profile"
                />
              }
            />
            {editable ? (
              <Input
                style={{ fontSize: 25 }}
                value={inputValue}
                onChange={handleChange}
                onBlur={toggleEditable}
                onPressEnter={handleSave}
                autoFocus
              />
            ) : (
              <div style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    marginRight: "10px",
                    fontSize: 25,
                    fontWeight: "bold",
                    marginLeft: 20,
                    display: "flex",
                  }}
                >
                  {inputValue}
                </div>
                <Button type="primary" onClick={toggleEditable}>
                  Edit
                </Button>
              </div>
            )}
          </div>
          <div></div>

          <Content
            className="userP"
            style={{
              margin: "24px 16px 0",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                padding: 24,
                background: colorBgContainer,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "row",
                flexWrap: "wrap",
              }}
            >
              {obj.map((myPost) => {
                if (myPost.userId === localStorage.getItem("userId")) {
                  return (
                    <div
                      key={myPost.PostId}
                      style={{ maxWidth: 300, marginBottom: 10 }}
                    >
                      <PostCard
                        imgAvatar={myPost.imgAvatar}
                        date={myPost.date}
                        time={myPost.time}
                        desc={myPost.desc}
                        imgUrl={myPost.imgUrl}
                        postId={myPost.postId}
                        name={myPost.name}
                        bookmarks={myPost.bookmarks}
                        likes={myPost.likes}
                        comment={myPost.comment}
                        userId={myPost.userId}
                      />
                    </div>
                  );
                }
              })}
            </div>
          </Content>
        </Layout>
        <FNav />
      </Layout>
    </>
  );
};

export default MyProfile;
