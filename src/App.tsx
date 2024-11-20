import Home from "./Components/Home";
import { FloatButton } from "antd";
import MyLikes from "./Components/MyLikes";
import MyBookmark from "./Components/MyBookmarks";
import { Route, Routes } from "react-router-dom";
import SignIn from "./Components/SignIn";
import LogOut from "./Components/LogOut";
import SignUpCard from "./Components/SignUp";
// import Messages from "./Components/Messages";
import CreatePost from "./Components/CreatePost";
import MyProfile from "./Components/MyProfile";
import NotFound from "./Components/NotFound";
// import MyPostTable from "./Components/MyPostTable";
// import MyPost from "./Components/MyPost";

function App() {
  return (
    <>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUpCard />} />
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/logout" element={<LogOut />} />

        {/* 
        
        <Route path="/messages" element={<Messages />} />
       
        <Route path="/table" element={<MyPostTable />} />
        <Route path='/mypost' element={<MyPost/>}/> */}
        <Route path="/mybookmark" element={<MyBookmark />} />
        <Route path="/mylikes" element={<MyLikes />} />
        <Route path="/myProfile" element={<MyProfile />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
      <FloatButton.BackTop />
    </>
  );
}

export default App;
