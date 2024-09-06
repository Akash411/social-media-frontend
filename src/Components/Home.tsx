import { useGlobalContext } from '../Context';
import FNav from './FooterNav';
import HNav from './NavBar';
import SiderNav from './SiderNav';
import { useMediaQuery } from 'react-responsive';
import PostCard from './PostCard';
import { Layout, theme } from 'antd';
import './Home.css';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useEffect, useState } from 'react';
import { Post } from '../reducer';

const { Header, Content } = Layout;

interface commentItemObj{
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

const Home = () => {
  const { obj, userImg } = useGlobalContext();
  const [items, setItems] = useState<Post[]>([]);
  const [tenpostCard, setTenpostCard] = useState<number>(10);
  const [reachedAtBottom, setReachedAtBottom] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true); 

  const fetchData = () => {
    console.log("fetch data is working correctly")
    const newItems = obj.slice(tenpostCard - 10, tenpostCard);
    setItems(prevItem => [...prevItem, ...newItems]);
    console.log("items => ",[...items, ...newItems]);
    setTenpostCard((pre:number) => {return pre + 10});
    
  };

  const handleScroll = () => {
    if (
      window.innerHeight + document.documentElement.scrollTop !== document.documentElement.offsetHeight
    ) {
      setReachedAtBottom(false);
    } else {
      setReachedAtBottom(true);
    }
  };

  useEffect(()=>{
    if(!initialLoad){
    fetchData();
    window.addEventListener('scroll', handleScroll); // Add scroll event listener
    return () => {
      window.removeEventListener('scroll', handleScroll); // Cleanup scroll event listener
    };
  }else{
    setInitialLoad(false)
  }
  },[initialLoad]);

  const updateListItem = () =>{
    const newItems = obj.slice(0, tenpostCard-10);
    setItems(newItems);

  }
  useEffect(() => {
    updateListItem();
  }, [obj]);

  const isMobile = useMediaQuery({ maxWidth: 768 });
  const fun = (iit: PostCardProps) => {
    return (
        
      <div key={iit.cardId} data-testid="post-card">
        
        <PostCard
          imgAvatar={userImg}
          date={iit.date}
          time={iit.time}
          user={iit.user}
          desc={iit.desc}
          img={iit.img}
          cardId={iit.cardId}
          name={iit.name}
          bookmarked={iit.bookmarked}
          liked={iit.liked}
          comment = {iit.comment}
        />
      </div>
    );
  };
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  return (
    <>
      <SiderNav value={1}  data-testid="sider-nav"/>
      {isMobile && <HNav data-testid="header-nav"/>}
      <Layout style={{marginBottom:40}}>
        <Layout className="site-layout">
          <Header style={{ padding: 0, background: colorBgContainer }} data-testid="header"/>
          <h1 style={{ textAlign: 'center' }}  data-testid="all-users-posts-header">All Users Posts</h1>
          <Content style={{ margin: '24px 16px 0', overflow: 'initial' }} data-testid="content-section">
            <div style={{ padding: 24,background: colorBgContainer,  display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            
            <InfiniteScroll   
    dataLength={items.length} 
    next={fetchData}
    hasMore={!reachedAtBottom}
    loader={<h4>Loading...</h4>}
    endMessage={
      <p style={{ textAlign: 'center' }}>
        <b>Yay! You have seen it all</b>
      </p>
    }
  >
    {items.map(fun)}
  </InfiniteScroll>
              
            </div>
          </Content>
        </Layout>
        <FNav data-testid="footer-nav"/>
      </Layout>
    </>
  );
};

export default Home;
