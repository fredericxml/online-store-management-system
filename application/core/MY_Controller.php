<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class MY_Controller extends CI_Controller {
    public function __construct() {
        parent::__construct();
        $this->Login_model->restoreSession();
    }

    protected function requireAdmin() {
        if ($this->session->userdata('admin') !== TRUE) {
            redirect('login');
        }
    }

    protected function requirePost() {
        if ($this->input->method() !== 'post') {
            show_error('Method not allowed.', 405);
        }
    }
}
