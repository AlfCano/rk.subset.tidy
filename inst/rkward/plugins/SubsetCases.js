// this code was generated using the rkwarddev package.
// perhaps don't make changes here, but in the rkwarddev script instead!

function preview(){
	
    function getSafeCol(fullPath) {
        if (!fullPath) return '';
        var raw = fullPath;
        if (raw.indexOf('[[') > -1) {
             raw = raw.split('[[')[1].replace(']]', '').replace(/[\"']/g, '');
        } else if (raw.indexOf('$') > -1) {
             raw = raw.split('$')[1];
        }
        return '`' + raw + '`';
    }

    function getArrayCols(vars) {
        if (!vars) return [];
        var arr = vars.split('\n').filter(Boolean);
        return arr.map(function(v) { return getSafeCol(v); });
    }

    function genDropFactorsCode(target) {
        return 'for (col_nm in names(' + target + ')) {\n' +
               '  if (is.factor(' + target + '[[col_nm]])) {\n' +
               '    ' + target + '[[col_nm]] <- forcats::fct_drop(' + target + '[[col_nm]])\n' +
               '  }\n' +
               '}\n';
    }

    function genLabelRestoreCode(src, dst) {
        return 'for (col_nm in names(' + dst + ')) {\n' +
               '  if (col_nm %in% names(' + src + ')) {\n' +
               '    for (a_nm in c(\'.rk.meta\', \'label\', \'variable.label\')) {\n' +
               '      val <- attr(' + src + '[[col_nm]], a_nm)\n' +
               '      if (!is.null(val)) attr(' + dst + '[[col_nm]], a_nm) <- val\n' +
               '    }\n' +
               '  }\n' +
               '}\n';
    }
  
      var df = getValue('c1_df');
      if (df === '') return;
      var filter_txt = getValue('c1_filter_txt').trim();
      var f_var_raw = getValue('c1_filter_var');
      var f_op = getValue('c1_filter_op');
      var f_val = getValue('c1_filter_val').trim();
      var mode = getValue('c1_slice_mode');
      var drop_lvls = getValue('c1_drop_lvls') === '1';

      var cmd = df;
      var final_filter = '';

      if (filter_txt !== '') {
          final_filter = filter_txt;
      } else if (f_var_raw !== '') {
          var f_var = getSafeCol(f_var_raw);
          if (f_op === 'is.na') {
              final_filter = 'is.na(' + f_var + ')';
          } else if (f_op === '!is.na') {
              final_filter = '!is.na(' + f_var + ')';
          } else if (f_val !== '') {
              final_filter = f_var + ' ' + f_op + ' ' + f_val;
          }
      }

      if (final_filter !== '') {
          cmd += ' %>% dplyr::filter(' + final_filter + ')';
      }

      if (mode === 'range') {
          cmd += ' %>% dplyr::slice(' + getValue('c1_range_from') + ':' + getValue('c1_range_to') + ')';
      } else if (mode === 'head') {
          cmd += ' %>% dplyr::slice_head(n = ' + getValue('c1_n_head') + ')';
      } else if (mode === 'tail') {
          cmd += ' %>% dplyr::slice_tail(n = ' + getValue('c1_n_tail') + ')';
      } else if (mode === 'sample') {
          cmd += ' %>% dplyr::slice_sample(n = ' + getValue('c1_n_samp') + ')';
      }
    
      echo('require(dplyr)\n');
      if (drop_lvls) echo('require(forcats)\n');
      echo('preview_data <- as.data.frame(' + cmd + ' %>% utils::head(50))\n');
      if (drop_lvls) {
          echo(genDropFactorsCode('preview_data'));
      }
      echo(genLabelRestoreCode(df, 'preview_data'));
    
}

function preprocess(is_preview){
	// add requirements etc. here
	if(is_preview) {
		echo("if(!base::require(dplyr)){stop(" + i18n("Preview not available, because package dplyr is not installed or cannot be loaded.") + ")}\n");
	} else {
		echo("require(dplyr)\n");
	}	if(is_preview) {
		echo("if(!base::require(forcats)){stop(" + i18n("Preview not available, because package forcats is not installed or cannot be loaded.") + ")}\n");
	} else {
		echo("require(forcats)\n");
	}
}

function calculate(is_preview){
	// read in variables from dialog


	// the R code to be evaluated

    function getSafeCol(fullPath) {
        if (!fullPath) return '';
        var raw = fullPath;
        if (raw.indexOf('[[') > -1) {
             raw = raw.split('[[')[1].replace(']]', '').replace(/[\"']/g, '');
        } else if (raw.indexOf('$') > -1) {
             raw = raw.split('$')[1];
        }
        return '`' + raw + '`';
    }

    function getArrayCols(vars) {
        if (!vars) return [];
        var arr = vars.split('\n').filter(Boolean);
        return arr.map(function(v) { return getSafeCol(v); });
    }

    function genDropFactorsCode(target) {
        return 'for (col_nm in names(' + target + ')) {\n' +
               '  if (is.factor(' + target + '[[col_nm]])) {\n' +
               '    ' + target + '[[col_nm]] <- forcats::fct_drop(' + target + '[[col_nm]])\n' +
               '  }\n' +
               '}\n';
    }

    function genLabelRestoreCode(src, dst) {
        return 'for (col_nm in names(' + dst + ')) {\n' +
               '  if (col_nm %in% names(' + src + ')) {\n' +
               '    for (a_nm in c(\'.rk.meta\', \'label\', \'variable.label\')) {\n' +
               '      val <- attr(' + src + '[[col_nm]], a_nm)\n' +
               '      if (!is.null(val)) attr(' + dst + '[[col_nm]], a_nm) <- val\n' +
               '    }\n' +
               '  }\n' +
               '}\n';
    }
  
      var df = getValue('c1_df');
      if (df === '') return;
      var filter_txt = getValue('c1_filter_txt').trim();
      var f_var_raw = getValue('c1_filter_var');
      var f_op = getValue('c1_filter_op');
      var f_val = getValue('c1_filter_val').trim();
      var mode = getValue('c1_slice_mode');
      var drop_lvls = getValue('c1_drop_lvls') === '1';

      var cmd = df;
      var final_filter = '';

      if (filter_txt !== '') {
          final_filter = filter_txt;
      } else if (f_var_raw !== '') {
          var f_var = getSafeCol(f_var_raw);
          if (f_op === 'is.na') {
              final_filter = 'is.na(' + f_var + ')';
          } else if (f_op === '!is.na') {
              final_filter = '!is.na(' + f_var + ')';
          } else if (f_val !== '') {
              final_filter = f_var + ' ' + f_op + ' ' + f_val;
          }
      }

      if (final_filter !== '') {
          cmd += ' %>% dplyr::filter(' + final_filter + ')';
      }

      if (mode === 'range') {
          cmd += ' %>% dplyr::slice(' + getValue('c1_range_from') + ':' + getValue('c1_range_to') + ')';
      } else if (mode === 'head') {
          cmd += ' %>% dplyr::slice_head(n = ' + getValue('c1_n_head') + ')';
      } else if (mode === 'tail') {
          cmd += ' %>% dplyr::slice_tail(n = ' + getValue('c1_n_tail') + ')';
      } else if (mode === 'sample') {
          cmd += ' %>% dplyr::slice_sample(n = ' + getValue('c1_n_samp') + ')';
      }
    
      echo('subset_data <- ' + cmd + '\n');
      if (drop_lvls) {
          echo(genDropFactorsCode('subset_data'));
      }
      echo(genLabelRestoreCode(df, 'subset_data'));
    
}

function printout(is_preview){
	// read in variables from dialog


	// printout the results
	if(!is_preview) {
		new Header(i18n("Subset Cases results")).print();	
	}
    if (typeof is_preview === 'undefined' || !is_preview) {
        echo('rk.header("Subset Cases (Filter & Slice)")\n');
        echo('rk.print("<b>Data saved as:</b> <code>' + getValue('c1_save') + '</code>")\n');
        if (getValue('c1_drop_lvls') === '1') {
            echo('rk.print("<i>Unused factor levels dropped (forcats::fct_drop).</i>")\n');
        }
    }
  
	if(!is_preview) {
		//// save result object
		// read in saveobject variables
		var c1Save = getValue("c1_save");
		var c1SaveActive = getValue("c1_save.active");
		var c1SaveParent = getValue("c1_save.parent");
		// assign object to chosen environment
		if(c1SaveActive) {
			echo(".GlobalEnv$" + c1Save + " <- subset_data\n");
		}	
	}

}

