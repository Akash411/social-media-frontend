import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { ConfigProvider, Input, Modal,Typography } from 'antd';
import enUS from 'antd/lib/locale/en_US';
import {commentItemObj, useGlobalContext} from '../Context.tsx'
import { useCallback, useEffect, useState } from 'react';
import {
    EditOutlined,
    DeleteOutlined,
  } from '@ant-design/icons';


export type TableListItem = {
  key: number;
  name: string;
  desc: string;
  num_of_comment: number;
  created_at: string;
};

const MyPostTable: React.FC =  () => {
  const { Text } = Typography;
    const { obj,DeletePostObj, updateObj,editPostCommentData, DeletePostComent } = useGlobalContext();
    const [tableData, setTableData] = useState<TableListItem[]>([]);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editingData, setEditingData] = useState<TableListItem | null>(null);

    const [isEditingComment, setIsEditingComment] = useState<boolean>(false);
    const [editingCommentData, setEditingCommentData] = useState<commentItemObj | null>(null);

    const handleEdit = (record: TableListItem) =>{
        setIsEditing(true);
        setEditingData({...record});
        console.log("Edit")
    }
    const handleDelete = (record: TableListItem) => {
        Modal.confirm({
            title: 'Are you sure you want to Delete this post',
            okText:'Yes',
            okType:'danger',
            onOk:()=>{
                DeletePostObj(record.key);
            }
        })
        console.log("Delete" + record.key);
        
    }
    const resetEditing = () =>{
        setIsEditing(false);
        setEditingData(null);
        setIsEditingComment(false);
    }

    const handleCommentDelete = (record: TableListItem, commentId: number) => {
      Modal.confirm({
          title: 'Are you sure you want to Delete this Comment',
          okText:'Yes',
          okType:'danger',
          onOk:()=>{
            DeletePostComent(record.key, commentId);
          }
      })
      console.log("comment deleted hello" );
      
  }
  const handleCommentEdit = (comments:commentItemObj[], commentId: number) => {
    console.log(comments?.filter(elm => elm?.comment_id == commentId));
    const foundComment = comments.find((elm) => elm.comment_id === commentId);
    if (foundComment) {
      setEditingCommentData(foundComment);
    }
    setIsEditingComment(true);
    
}
  
  const expandedRowRender = (record: TableListItem) => {

    const comments = obj.find((item) => item.cardId === record.key)?.comment || [];
      return (
        <>
        <ProTable
          columns={[
            { title: 'Name', dataIndex: 'name', key: 'name' },
            { title: 'Date', dataIndex: 'date', key: 'date' },
    
            { title: 'comment', dataIndex: 'commentData', key: 'commentData' },
            {
              title: 'Edit',
              width: 80,
              align: 'center',
              dataIndex: 'edit',
              render: (_, record) => (
                  <>
                <EditOutlined style={{color:"blue"}} onClick={() =>{ handleCommentEdit(comments,record.key)}}/>
                </>
              ),
            },
            {
              title: 'Delete',
              width: 80,
              align: 'center',
              dataIndex: 'delete',
              render: (_, commentRecord: { key: number }) => (
                <DeleteOutlined
                  style={{ color: 'orange' }}
                  onClick={() => handleCommentDelete(record, commentRecord.key)}
                />
              ),
            },
          ]}
          headerTitle={false}
          search={false}        
          options={false}
          dataSource={comments.map((comment) => ({
            key: comment.comment_id,
            name: comment.comment_by_user,
            date: comment.date_of_comment,
            commentData: comment.commentData,
          }))}
          rowKey="key"
          pagination={false}
        />
        <Modal
                title="Edit post Comment"
                open={isEditingComment}
                onCancel={()=>{
                    resetEditing();
                }}
                okText="Save"
                onOk={()=>{
                  editingCommentData? editPostCommentData(editingCommentData): 
                    resetEditing();
                    resetEditing();
                }}
                >
                  <label htmlFor="commentField">
                     <Text strong style={{ color: '#1890ff', fontSize: '16px' }}>Edit Comment</Text>
                   </label>
                    <Input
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
        </>
      );
    };
    const updateTableData = useCallback(() => {
        const updatedData: TableListItem[] = [];
        obj.forEach(elm => {
            if (elm.user) {
                updatedData.push({
                    key: elm.cardId,
                    name: elm.name,
                    desc: elm.desc,
                    created_at: elm.date,
                    num_of_comment: elm.comment.length,
                });
            }
        });
        setTableData(updatedData);
    },[obj]);

    const columns: ProColumns<TableListItem>[] = [
        {
          title: 'name',
          width: 120,
          dataIndex: 'name',
          render: (_) => <a>{_}</a>,
        },
        {
            title: 'desc',
            width: 120,
            dataIndex: 'desc',
        },
        {
          title: 'created_at',
          width: 120,
          dataIndex: 'created_at',
        },
        {
          title: 'comment',
          width: 120,
          dataIndex: 'num_of_comment',
          align: 'right',
          sorter: (a, b) => a.num_of_comment - b.num_of_comment,
        },
        {
          title: 'Edit',
          width: 80,
          align: 'center',
          dataIndex: 'edit',
          render: (_, record) => (
              <>
            <EditOutlined style={{color:"blue"}} onClick={() =>{ handleEdit(record)}}/>
            </>
          ),
        },
        {
          title: 'Delete',
          width: 80,
          align: 'center',
          dataIndex: 'delete',
          render: (_, record) => (
              <>
            <DeleteOutlined style={{color:"red"}} onClick={() => handleDelete(record)}/>
            </>
          ),
        },
      ];
      
    useEffect(() => {
        updateTableData();
    }, [obj,updateTableData]);
    
  return (
    <>
    
    <ConfigProvider locale={enUS}>
                <ProTable<TableListItem>
                columns={columns}
                dataSource={tableData}
                rowKey="key"
                pagination={{
                    showQuickJumper: true,
                }}
                expandable={{ expandedRowRender: (record) => expandedRowRender(record) }}
                search={false}
                dateFormatter="string"
                headerTitle="My Posts"
                options={false}
                />
                <Modal
                title="Edit post data"
                open={isEditing}
                onCancel={()=>{
                    resetEditing();
                }}
                okText="Save"
                onOk={()=>{
                    setTableData(pre=>{
                        return pre.map((elm)=>(elm.key == editingData?.key ? editingData: elm))
                    })
                    editingData? updateObj(editingData): 
                    resetEditing();
                    resetEditing();
                }}
                >
                  <label htmlFor="nameField">
                     <Text strong style={{ color: '#1890ff', fontSize: '16px' }}>name</Text>
                   </label>
                    <Input
                    value={editingData?.name} 
                    onChange={(e)=>{
                        setEditingData((pre:TableListItem | null)=>{
                            if(pre){
                            return {...pre, name: e.target.value}
                            }return null;
                        });
                    }}>
                    </Input>
                    <label htmlFor="description">
                     <Text strong style={{ color: '#1890ff', fontSize: '16px' }}>description</Text>
                   </label>
                    <Input
                    value={editingData?.desc} 
                    onChange={(e)=>{
                        setEditingData((pre:TableListItem | null)=>{
                            if(pre){
                            return {...pre, desc: e.target.value}
                            }return null;
                        });
                    }}>
                    </Input>

                </Modal>
                </ConfigProvider>
    </>
    
  );
};

export default MyPostTable;