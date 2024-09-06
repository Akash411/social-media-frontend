import React from 'react';
import FNav from './FooterNav.tsx'
import HNav from './NavBar.tsx'
import SiderNav from './SiderNav.tsx';
import { useMediaQuery } from 'react-responsive';
import { Layout, theme} from 'antd';
import MyPostTable from './MyPostTable.tsx';

const { Header, Content } = Layout;



const MyPost: React.FC = () => {

  const isMobile = useMediaQuery({ maxWidth: 768 })
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  return (
    <>
    <SiderNav value={6}/>
    {isMobile && (<HNav/>)}
    <Layout style={{marginBottom:40}}>
      

      
      <Layout className="site-layout"  >
        <Header style={{ padding: 0, background: colorBgContainer }} />
        <h2 style={{textAlign:'center', marginBottom:'-10px',marginTop:20}}>My All Posts</h2>
        <Content className='userP' style={{minWidth:400, margin: '24px 16px 0', display:'flex', flexDirection:'column'}}>
          <MyPostTable/>
        </Content>
      </Layout>
      <FNav/>
    </Layout>
    </>
  );
};

export default MyPost;
