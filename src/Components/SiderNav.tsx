import { Link } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import "./Home.css";
import {
  UserOutlined,
  VideoCameraOutlined,
  LogoutOutlined,
  HomeOutlined,
  MessageOutlined,
  HeartOutlined,
  BookOutlined,
  UserSwitchOutlined,
} from "@ant-design/icons";
import { Layout, Menu, message, theme } from "antd";
import type { MenuProps } from "antd";
const { Header, Sider } = Layout;

export type siderProps = {
  value: number;
};

const SiderNav = (props: siderProps) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    message.success("Logout successfully");
  };

  const items: MenuProps["items"] = [
    {
      label: <Link to="/home">Home</Link>,
      key: 1,
      icon: <HomeOutlined />,
    },
    // {
    //   label: (
    //     <Link to="/messages" rel="noopener noreferrer">
    //       Message
    //     </Link>
    //   ),
    //   key: 2,
    //   icon: <MessageOutlined />,
    // },
    {
      label: <Link to="/create">Create Post</Link>,
      key: 3,
      icon: <VideoCameraOutlined />,
    },
    {
      label: <Link to="/mylikes">My Likes</Link>,
      key: 4,
      icon: <HeartOutlined />,
    },
    {
      label: <Link to="/mybookmark">My Bookmarks</Link>,
      key: 5,
      icon: <BookOutlined />,
    },
    // {
    //   label: <Link to="/mypost">My Post</Link>,
    //   key: 6,
    //   icon: <UserSwitchOutlined />,
    // },
    {
      label: <Link to="/myProfile">My Profile</Link>,
      key: 7,
      icon: <UserOutlined />,
    },
    {
      label: <Link to="/logout">Log Out</Link>,
      key: 8,
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  return (
    <>
      {!isMobile && (
        <Sider
          style={{
            overflow: "auto",
            height: "100vh",
            position: "fixed",
            left: 0,
            top: 0,
            bottom: 0,
            background: colorBgContainer,
            borderRight: "1px solid lightgray",
          }}
        >
          <div className="demo-logo-vertical" />
          <Header
            style={{
              padding: 0,
              background: colorBgContainer,
              textAlign: "center",
              fontWeight: "bold",
              fontSize: 20,
            }}
          >
            Social Media
          </Header>
          <Menu
            mode="vertical"
            items={items}
            defaultSelectedKeys={[`${props.value}`]}
            defaultOpenKeys={["sub1"]}
          />
          ;
        </Sider>
      )}
    </>
  );
};
export default SiderNav;
