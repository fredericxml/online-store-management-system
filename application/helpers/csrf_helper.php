<?php
defined('BASEPATH') OR exit('No direct script access allowed');

function csrf_field() {
    $security = get_instance()->security;
    return '<input type="hidden" name="' . html_escape($security->get_csrf_token_name())
        . '" value="' . html_escape($security->get_csrf_hash()) . '">';
}
