<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Login_model extends CI_Model {
    const REMEMBER_SECONDS = 2592000;

    public function login() {
        $username = $this->input->post('username', TRUE);
        $password = $this->input->post('password');
        $admin = $this->db->get_where('admin', ['username' => $username])->row_array();

        if (!$admin || !is_string($password) || !password_verify($password, $admin['password'])) {
            $this->session->set_flashdata('status', 'Incorrect username or password!');
            redirect('login');
        }

        $key = '';
        if ($this->input->post('rememberMe') !== NULL) {
            $token = bin2hex(random_bytes(32));
            $expires = time() + self::REMEMBER_SECONDS;
            $key = $expires . ':' . hash('sha256', $token);
            set_cookie('admin', $admin['id'] . ':' . $token, self::REMEMBER_SECONDS);
        } else {
            delete_cookie('admin');
        }
        $this->db->where('id', $admin['id'])->update('admin', ['login_key' => $key]);
        $this->startSession($admin['id']);
        redirect('manage');
    }

    private function startSession($id) {
        $this->session->sess_regenerate(TRUE);
        $this->session->set_userdata(['id' => $id, 'admin' => TRUE]);
    }

    public function restoreSession() {
        if ($this->session->userdata('admin') === TRUE) {
            $admin = $this->db->get_where('admin', ['id' => $this->session->userdata('id')])->row_array();
            if ($admin) {
                return;
            }
            $this->session->unset_userdata(['id', 'admin']);
        }

        $cookie = get_cookie('admin');
        if ($cookie === NULL) {
            return;
        }
        if (is_string($cookie) && preg_match('/^([1-9][0-9]*):([a-f0-9]{64})$/D', $cookie, $parts)) {
            $admin = $this->db->get_where('admin', ['id' => $parts[1]])->row_array();
            if ($admin && preg_match('/^([0-9]+):([a-f0-9]{64})$/D', $admin['login_key'], $key)
                && (int) $key[1] > time() && hash_equals($key[2], hash('sha256', $parts[2]))) {
                $this->startSession($admin['id']);
                return;
            }
        }
        delete_cookie('admin');
    }

    public function logout() {
        $id = $this->session->userdata('id');
        if ($id !== NULL) {
            $this->db->where('id', $id)->update('admin', ['login_key' => '']);
        }
        delete_cookie('admin');
        $this->session->sess_destroy();
    }
}
