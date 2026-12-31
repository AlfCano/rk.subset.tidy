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
  
      var df = getValue('c2_df');
      if (df === '') return;
      var keep = getArrayCols(getValue('c2_keep'));
      var drop = getArrayCols(getValue('c2_drop'));
      var adv = getValue('c2_adv').trim();

      var sort_vars = getArrayCols(getValue('c2_sort'));
      var is_desc = getValue('c2_desc') === '1';
      var drop_lvls = getValue('c2_drop_lvls') === '1';

      var cmd = 'utils::head(' + df + ', 50)';

      var sel_args = [];
      if (keep.length > 0) sel_args.push(keep.join(', '));
      if (drop.length > 0) {
          var drop_fmt = drop.map(function(c) { return '!' + c; }).join(', ');
          sel_args.push(drop_fmt);
      }
      if (adv !== '') sel_args.push(adv);

      if (sel_args.length > 0) {
          cmd += ' %>% dplyr::select(' + sel_args.join(', ') + ')';
      }

      if (sort_vars.length > 0) {
          var sort_args = sort_vars.map(function(c) {
              return is_desc ? 'dplyr::desc(' + c + ')' : c;
          }).join(', ');
          cmd += ' %>% dplyr::arrange(' + sort_args + ')';
      }
      
      echo('require(dplyr)\n');
      if (drop_lvls) echo('require(forcats)\n');
      echo('preview_data <- as.data.frame(' + cmd + ')\n');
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
  
      var df = getValue('c2_df');
      if (df === '') return;
      var keep = getArrayCols(getValue('c2_keep'));
      var drop = getArrayCols(getValue('c2_drop'));
      var adv = getValue('c2_adv').trim();

      var sort_vars = getArrayCols(getValue('c2_sort'));
      var is_desc = getValue('c2_desc') === '1';
      var drop_lvls = getValue('c2_drop_lvls') === '1';

      var cmd = df;

      var sel_args = [];
      if (keep.length > 0) sel_args.push(keep.join(', '));
      if (drop.length > 0) {
          var drop_fmt = drop.map(function(c) { return '!' + c; }).join(', ');
          sel_args.push(drop_fmt);
      }
      if (adv !== '') sel_args.push(adv);

      if (sel_args.length > 0) {
          cmd += ' %>% dplyr::select(' + sel_args.join(', ') + ')';
      }

      if (sort_vars.length > 0) {
          var sort_args = sort_vars.map(function(c) {
              return is_desc ? 'dplyr::desc(' + c + ')' : c;
          }).join(', ');
          cmd += ' %>% dplyr::arrange(' + sort_args + ')';
      }
      
      echo('tidy_data <- ' + cmd + '\n');
      if (drop_lvls) {
          echo(genDropFactorsCode('tidy_data'));
      }
      echo(genLabelRestoreCode(df, 'tidy_data'));
    
}

function printout(is_preview){
	// read in variables from dialog


	// printout the results
	if(!is_preview) {
		new Header(i18n("Select & Arrange results")).print();	
	}
    if (typeof is_preview === 'undefined' || !is_preview) {
        echo('rk.header("Select & Arrange Variables")\n');
        echo('rk.print("<b>Data saved as:</b> <code>' + getValue('c2_save') + '</code>")\n');
        if (getValue('c2_drop_lvls') === '1') {
            echo('rk.print("<i>Unused factor levels dropped (forcats::fct_drop).</i>")\n');
        }
    }
  
	if(!is_preview) {
		//// save result object
		// read in saveobject variables
		var c2Save = getValue("c2_save");
		var c2SaveActive = getValue("c2_save.active");
		var c2SaveParent = getValue("c2_save.parent");
		// assign object to chosen environment
		if(c2SaveActive) {
			echo(".GlobalEnv$" + c2Save + " <- tidy_data\n");
		}	
	}

}

