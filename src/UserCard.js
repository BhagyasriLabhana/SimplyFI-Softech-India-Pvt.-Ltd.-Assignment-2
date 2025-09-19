import React, { useState } from "react";
import { Card, Button, Modal, Form, Input } from "antd";
import { HeartOutlined, HeartFilled, EditOutlined, DeleteOutlined } from "@ant-design/icons";

function UserCard({ user, onDelete, onUpdate }) {
  const [isFav, setIsFav] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form] = Form.useForm();

  const handleFavClick = () => {
    setIsFav(!isFav);
  };

  const handleEditClick = () => {
    setIsEditing(true);
    form.setFieldsValue({
      name: user.name,
      email: user.email,
      phone: user.phone,
      website: user.website,
    });
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      onUpdate(user.id, values);
      setIsEditing(false);
    });
  };

  return (
    <>
      <Card
        style={{ width: 300, margin: 16 }}
        cover={
          <img
            alt={`${user.username} avatar`}
            src={`https://api.dicebear.com/6.x/avataaars/svg?seed=${user.username}&mood=happy`}
          />
        }
        actions={[
          isFav ? (
            <HeartFilled
              key="fav"
              style={{ color: "red" }}
              onClick={handleFavClick}
            />
          ) : (
            <HeartOutlined key="fav" onClick={handleFavClick} />
          ),
          <EditOutlined key="edit" onClick={handleEditClick} />,
          <DeleteOutlined key="delete" onClick={() => onDelete(user.id)} />,
        ]}
      >
        <Card.Meta
          title={user.name}
          description={
            <>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Website:</strong> {user.website}</p>
              <p><strong>Company:</strong> {user.company.name}</p>
            </>
          }
        />
      </Card>

      {/* Edit Modal */}
      <Modal
        title="Edit User"
        open={isEditing}
        onOk={handleSave}
        onCancel={() => setIsEditing(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>
          <Form.Item name="website" label="Website">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default UserCard;
