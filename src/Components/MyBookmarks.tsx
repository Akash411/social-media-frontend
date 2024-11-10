// Navbar.tsx
import React, { useEffect } from "react";
import { useGlobalContext } from "../Context.tsx";
import FNav from "./FooterNav.tsx";
import HNav from "./NavBar.tsx";
import SiderNav from "./SiderNav.tsx";
import { useMediaQuery } from "react-responsive";
import PostCard from "./PostCard.tsx";
import { Layout, message, theme } from "antd";
import { PostCardProps } from "./PostCard";
const { Header, Content } = Layout;

const MyBookmark: React.FC = () => {
  const { obj, userImg, stateUpdate } = useGlobalContext();
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const myBookmarkedPosts = async () => {
    const loadingMessage = message.loading("Processing...", 0);
    try {
      const response = await fetch(
        `http://localhost:8001/api/users/myBookmarkedPosts?userId=${userId}`,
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
        stateUpdate(data.reverse());
        message.success("Bookmarked Posts fetch successfully");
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
    myBookmarkedPosts();
  }, []);

  return (
    <>
      <SiderNav value={5} />
      {isMobile && <HNav />}
      <Layout style={{ marginBottom: 40 }}>
        <Layout className="site-layout">
          <Header style={{ padding: 0, background: colorBgContainer }} />
          <h2 style={{ textAlign: "center" }}>My Bookmarks</h2>
          <Content style={{ margin: "24px 16px 0", overflow: "initial" }}>
            <div
              style={{
                padding: 24,
                background: colorBgContainer,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {obj.map((myPost) => {
                if (myPost?.bookmarks?.includes(userId)) {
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

export default MyBookmark;
