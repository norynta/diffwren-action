"""Refresh diffwren.mjs from the review engine in norynta/launchpad: python3 build.py <launchpad folder>"""
import json, sys
s = open(sys.argv[1] + '/packages/diffwren-core/src/runner-bundle.ts').read()
open('diffwren.mjs', 'w').write('// Generated from the Diffwren review engine. Do not edit.\n' + json.loads(s.split('RUNNER_JS = ', 1)[1]))
