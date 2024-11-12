import React from "react";
import { Form, Input, Button, message } from "antd";
import { useGlobalContext } from "../Context";
import { useNavigate } from "react-router-dom";

interface FormData {
  name: string;
  description: string;
  url: string;
}

const CustomForm: React.FC = () => {
  const navigate = useNavigate();
  const { createUserPost, userImg } = useGlobalContext();
  const [form] = Form.useForm();
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const onFinish = async (values: FormData) => {
    const loadingMessage = message.loading("Posting...", 0);
    const body = {
      desc: values?.description,
      comment: [],
      likes: [],
      bookmarks: [],
      imgAvatar: userImg,
      imgUrl: values?.url,
    };

    try {
      const response = await fetch(
        `${process.env.API_URL}/api/users/createPost?userId=${userId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
          body: JSON.stringify(body),
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log(data, "created post :)");
        createUserPost(data);
        message.success("post created successfully");
        form.resetFields();
        navigate("/home");
      }
    } catch (error) {
      console.error("error in creating post:", error);
    } finally {
      loadingMessage();
    }
  };

  return (
    <Form<FormData>
      form={form}
      name="customForm"
      onFinish={onFinish}
      initialValues={{ description: "", url: "" }}
      layout="vertical"
    >
      {/* <Form.Item
        label="Name"
        name="name"
        rules={[{ required: true, message: "Please enter a name" }]}
      >
        <Input placeholder="Enter name" />
      </Form.Item> */}

      <Form.Item
        label="Image URL"
        name="url"
        rules={[
          { required: true, message: "Please enter a URL" },
          { type: "url", message: "Please enter a valid URL" },
        ]}
      >
        <Input placeholder="Enter URL" />
      </Form.Item>

      <Form.Item
        label="Description"
        name="description"
        rules={[{ required: true, message: "Please enter a description" }]}
      >
        <Input.TextArea rows={4} placeholder="Enter description" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};

export default CustomForm;
