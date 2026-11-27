<?php $i = 1; ?>
<?php foreach ($allProducts as $product) : ?>
  <tr>
    <th scope="row"><?= $i; $i++; ?></th>
    <td><?= html_escape($product['name']); ?></td>
    <td>
    	<a class="badge btn btn-outline-success p-2 mr-1" href="<?= base_url(); ?>manage/editProduct/<?= html_escape($product['id']); ?>">Edit</a>
			<form action="<?= base_url(); ?>manage/deleteProduct/<?= html_escape($product['id']); ?>" method="POST" class="d-inline" onsubmit="return confirm('Are you sure?');">
			  <?= csrf_field(); ?><button type="submit" class="badge btn btn-outline-danger p-2 ml-1">Delete</button></form>
		</td>
  </tr>
<?php endforeach; ?>