<?php
echo "PDO loaded: ";
var_dump(extension_loaded("PDO"));

echo "SQLite loaded: ";
var_dump(extension_loaded("pdo_sqlite"));

echo "Extension directory: ";
echo ini_get("extension_dir");

echo "<br>Loaded extensions:<pre>";
print_r(get_loaded_extensions());
echo "</pre>";
