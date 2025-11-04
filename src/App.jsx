import { Button, Form, Input, Modal } from 'antd';
import React, { useState } from 'react';
import { BiSolidHide } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { useContext } from './zustand/useContext';
import { nanoid } from 'nanoid';
import { useForm } from 'antd/es/form/Form';
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  const [password, setPassword] = useState(false);
  const [open, setopen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form] = useForm();

  const { contacts, setContect, deleteContact } = useContext();

  const unlockContect = (value) => {
    const password = btoa(value.password);
    if (password === selected.password) {
      const mobileField = document.getElementById(selected.id);
      mobileField.innerHTML = atob(selected.mobile);
      toast.success("Password matched. Mobile revealed.");
    } else {
      toast.error("Incorrect password.");
    }
    setPassword(false);
  };

  const addContact = (value) => {
    value.password = btoa(value.password);
    value.mobile = btoa(value.mobile);
    value.id = nanoid();
    setContect(value);
    handleClose();
    toast.success("Contact added.");
  };

  const handleClose = () => {
    setopen(false);
    form.resetFields();
  };

  const showPasswordModal = (value) => {
    setSelected(value);
    setPassword(true);
  };

  return (
    <>
      <div className='min-h-screen bg-black/70 py-12 flex justify-center'>
        <div className="w-9/12 p-10 bg-white rounded-xl shadow-md">
          <div className='flex justify-between items-center'>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Protected Contact</h2>
            <Button
              onClick={() => setopen(true)}
              type='primary'
              className='bg-green-400 hover:bg-green-500 font-bold mb-3 text-white'
            >
              New Contact
            </Button>
          </div>

          <table className="w-full table-auto border-collapse text-center">
            <thead>
              <tr className="bg-red-900 text-white">
                <th className="border px-4 py-2">SN</th>
                <th className="border px-4 py-2">Person</th>
                <th className="border px-4 py-2">Mobile</th>
                <th className="border px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-100">
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{item.Person}</td>
                  <td id={item.id} className="border px-4 py-2">{item.mobile}</td>
                  <td className="border px-4 py-2 flex justify-center gap-4">
                    <button
                      onClick={() => showPasswordModal(item)}
                      className="text-blue-600 hover:text-blue-800"
                      title="Show Mobile"
                    >
                      <BiSolidHide size={20} />
                    </button>
                    <button
                      onClick={() => {
                        deleteContact(item.id);
                        toast.success("Contact deleted.");
                      }}
                      className="text-red-600 hover:text-red-800 p-1"
                      title="Delete Contact"
                    >
                      <MdDelete size={19} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Unlock Contact Modal */}
        <Modal open={password} footer={null} onCancel={() => setPassword(false)}>
          <Form layout='vertical' onFinish={unlockContect}>
            <Form.Item
              label='Enter contact password'
              name='password'
              rules={[{ required: true, message: 'Please enter password' }]}
            >
              <Input.Password size='large' />
            </Form.Item>
            <Form.Item>
              <Button type='primary' size='large' htmlType='submit'>Unlock</Button>
            </Form.Item>
          </Form>
        </Modal>

        {/* Add New Contact Modal */}
        <Modal open={open} footer={null} onCancel={handleClose}>
          <Form layout='vertical' onFinish={addContact} form={form}>
            <Form.Item
              label='Person Name'
              name='Person'
              rules={[{ required: true, message: 'Please enter name' }]}
            >
              <Input size='large' placeholder='Enter Person Name..' />
            </Form.Item>
            <Form.Item
              label='Mo.Number'
              name='mobile'
              rules={[{ required: true, message: 'Please enter mobile' }]}
            >
              <Input size='large' placeholder='Enter Mobile No..' />
            </Form.Item>
            <Form.Item
              label='Password'
              name='password'
              rules={[{ required: true, message: 'Please enter password' }]}
            >
              <Input.Password size='large' placeholder='Enter Password' />
            </Form.Item>
            <Form.Item>
              <Button type='primary' htmlType='submit'>Submit</Button>
            </Form.Item>
          </Form>
        </Modal>

        <ToastContainer />
      </div>
    </>
  );
};

export default App;
