import { useGlobalContext } from "../Context";
import FNav from "./FooterNav";
import HNav from "./NavBar";
import SiderNav from "./SiderNav";
import { useMediaQuery } from "react-responsive";
import PostCard from "./PostCard";
import { Empty, Layout, message, theme } from "antd";
import "./Home.css";
import InfiniteScroll from "react-infinite-scroll-component";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const { Header, Content } = Layout;

const Home = () => {
  const { obj, stateUpdate } = useGlobalContext();
  const [items, setItems] = useState<Record<string, any>[]>([]);
  const [tenpostCard, setTenpostCard] = useState<number>(10);
  const [reachedAtBottom, setReachedAtBottom] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const fetchApi = async () => {
    try {
      const response = await fetch(
        `${process.env.API_URL}/api/users/fetchAllPosts`,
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
        message.success("posts fetch successfully");
      } else {
        message.error("fetch posts failed");
      }
    } catch (error) {
      console.error("Error during fetching:", error);
    }
  };

  const fetchData = () => {
    const newItems = obj.slice(tenpostCard - 10, tenpostCard);
    setItems((prevItem) => [...prevItem, ...newItems]);
    setTenpostCard((pre: number) => {
      return pre + 10;
    });
  };

  const handleScroll = () => {
    if (
      window.innerHeight + document.documentElement.scrollTop !==
      document.documentElement.offsetHeight
    ) {
      setReachedAtBottom(false);
    } else {
      setReachedAtBottom(true);
    }
  };

  useEffect(() => {
    if (!token) navigate("/signin");
    if (!initialLoad) {
      fetchApi();
      fetchData();
      window.addEventListener("scroll", handleScroll); // Add scroll event listener
      return () => {
        window.removeEventListener("scroll", handleScroll); // Cleanup scroll event listener
      };
    } else {
      setInitialLoad(false);
    }
  }, [initialLoad]);

  const updateListItem = () => {
    const newItems = obj.slice(0, tenpostCard - 10);
    setItems(newItems);
  };
  useEffect(() => {
    updateListItem();
  }, [obj]);

  const isMobile = useMediaQuery({ maxWidth: 768 });
  const fun = (iit: Record<string, any>) => {
    return (
      <div key={iit.postId} data-testid="post-card">
        <PostCard
          imgAvatar={iit.imgAvatar}
          date={iit.date}
          time={iit.time}
          desc={iit.desc}
          imgUrl={iit.imgUrl}
          postId={iit.postId}
          name={iit.name}
          bookmarks={iit.bookmarks}
          likes={iit.likes}
          comment={iit.comment}
          userId={iit.userId}
        />
      </div>
    );
  };
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  return (
    <>
      <SiderNav value={1} data-testid="sider-nav" />
      {isMobile && <HNav data-testid="header-nav" />}
      <Layout style={{ marginBottom: 40 }}>
        <Layout className="site-layout">
          <Header
            style={{ padding: 0, background: colorBgContainer }}
            data-testid="header"
          />
          <h1
            style={{ textAlign: "center" }}
            data-testid="all-users-posts-header"
          >
            All Users Posts
          </h1>
          <Content
            style={{ margin: "24px 16px 0", overflow: "initial" }}
            data-testid="content-section"
          >
            <div
              style={{
                padding: 24,
                background: colorBgContainer,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
              }}
            >
              {obj?.length === 0 ? (
                <Empty description="No data available." />
              ) : (
                <InfiniteScroll
                  dataLength={items.length}
                  next={fetchData}
                  hasMore={!reachedAtBottom}
                  loader={<h4>Loading...</h4>}
                  endMessage={
                    <p style={{ textAlign: "center" }}>
                      <b>Yay! You have seen it all</b>
                    </p>
                  }
                >
                  {items.map(fun)}
                </InfiniteScroll>
              )}
            </div>
          </Content>
        </Layout>
        <FNav data-testid="footer-nav" />
      </Layout>
    </>
  );
};

export default Home;
